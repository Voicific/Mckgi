/// <reference types="@types/deno" />

interface SubscriptionRequest {
  email: string;
  newsletter_id?: string;
}

interface Subscriber {
  id: string;
  email: string;
  is_active: boolean;
  newsletter_id?: string;
  subscribed_at: string;
}

Deno.serve(async (req: Request) => {
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
        'Access-Control-Max-Age': '86400',
        'Access-Control-Allow-Credentials': 'false'
    };

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
        const { email, newsletter_id }: SubscriptionRequest = await req.json();

        if (!email) {
            throw new Error('Email address is required');
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            throw new Error('Please provide a valid email address');
        }

        // Get environment variables
        const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
        const supabaseUrl = Deno.env.get('SUPABASE_URL');

        if (!serviceRoleKey || !supabaseUrl) {
            throw new Error('Supabase configuration missing');
        }

        // Check if email already exists
        const checkResponse = await fetch(`${supabaseUrl}/rest/v1/subscribers?email=eq.${encodeURIComponent(email)}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${serviceRoleKey}`,
                'apikey': serviceRoleKey,
                'Content-Type': 'application/json'
            }
        });

        if (!checkResponse.ok) {
            throw new Error('Failed to check existing subscription');
        }

        const existingSubscribers: Subscriber[] = await checkResponse.json();
        
        if (existingSubscribers.length > 0) {
            // Check if subscriber is already active
            const activeSubscriber = existingSubscribers.find((sub: Subscriber) => sub.is_active);
            if (activeSubscriber) {
                return new Response(JSON.stringify({
                    data: {
                        message: 'You are already subscribed to our newsletter!',
                        status: 'already_subscribed'
                    }
                }), {
                    headers: { ...corsHeaders, 'Content-Type': 'application/json' }
                });
            }
            
            // Reactivate inactive subscriber
            const updateResponse = await fetch(`${supabaseUrl}/rest/v1/subscribers?email=eq.${encodeURIComponent(email)}`, {
                method: 'PATCH',
                headers: {
                    'Authorization': `Bearer ${serviceRoleKey}`,
                    'apikey': serviceRoleKey,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    is_active: true,
                    newsletter_id: newsletter_id || null,
                    subscribed_at: new Date().toISOString()
                })
            });

            if (!updateResponse.ok) {
                throw new Error('Failed to reactivate subscription');
            }

            return new Response(JSON.stringify({
                data: {
                    message: 'Welcome back! Your subscription has been reactivated.',
                    status: 'reactivated'
                }
            }), {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            });
        }

        // Create new subscriber
        const insertResponse = await fetch(`${supabaseUrl}/rest/v1/subscribers`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${serviceRoleKey}`,
                'apikey': serviceRoleKey,
                'Content-Type': 'application/json',
                'Prefer': 'return=representation'
            },
            body: JSON.stringify({
                email: email.toLowerCase().trim(),
                newsletter_id: newsletter_id || null,
                subscribed_at: new Date().toISOString(),
                is_active: true
            })
        });

        if (!insertResponse.ok) {
            const errorText = await insertResponse.text();
            throw new Error(`Failed to subscribe: ${errorText}`);
        }

        const subscriberData: Subscriber[] = await insertResponse.json();

        return new Response(JSON.stringify({
            data: {
                message: 'Thank you for subscribing! You will receive our latest updates.',
                status: 'subscribed',
                subscriber: subscriberData[0]
            }
        }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error: unknown) {
        console.error('Newsletter subscription error:', error);

        const errorResponse = {
            error: {
                code: 'SUBSCRIPTION_FAILED',
                message: error instanceof Error ? error.message : 'Unknown error occurred'
            }
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});