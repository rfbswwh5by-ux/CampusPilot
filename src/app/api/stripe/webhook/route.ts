import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { getStripe } from "@/lib/stripe";
import { createClient } from "@supabase/supabase-js";
import Stripe from "stripe";

export async function POST(request: Request) {
  const signature=(await headers()).get("stripe-signature");
  const secret=process.env.STRIPE_WEBHOOK_SECRET;
  if(!signature||!secret) return NextResponse.json({error:"Webhook is not configured."},{status:400});

  const rawBody=await request.text();
  let event:Stripe.Event;
  try { event=getStripe().webhooks.constructEvent(rawBody,signature,secret); }
  catch { return NextResponse.json({error:"Invalid signature."},{status:400}); }

  const admin=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY!,{auth:{persistSession:false}});
  if(event.type==="checkout.session.completed") {
    const session=event.data.object as Stripe.Checkout.Session;
    const userId=session.metadata?.supabase_user_id||session.client_reference_id;
    if(userId) await admin.from("subscriptions").upsert({
      user_id:userId,
      stripe_customer_id:typeof session.customer==="string"?session.customer:null,
      stripe_subscription_id:typeof session.subscription==="string"?session.subscription:null,
      status:"active",
      updated_at:new Date().toISOString()
    },{onConflict:"user_id"});
  }
  if(event.type==="customer.subscription.updated"||event.type==="customer.subscription.deleted") {
    const sub=event.data.object as Stripe.Subscription;
    const userId=sub.metadata?.supabase_user_id;
    if(userId) await admin.from("subscriptions").upsert({
      user_id:userId,
      stripe_customer_id:typeof sub.customer==="string"?sub.customer:null,
      stripe_subscription_id:sub.id,
      status:sub.status,
      current_period_end: sub.items.data[0]?.current_period_end
  ? new Date(sub.items.data[0].current_period_end * 1000).toISOString()
  : null,
      updated_at:new Date().toISOString()
    },{onConflict:"user_id"});
  }
  return NextResponse.json({received:true});
}
