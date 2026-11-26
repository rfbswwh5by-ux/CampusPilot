import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getStripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  if(!user) return NextResponse.json({error:"Please sign in."},{status:401});

  const body=await request.json().catch(()=>({}));
  const interval=body.interval==="annual"?"annual":"monthly";
  const priceId=interval==="annual"?process.env.STRIPE_PLUS_ANNUAL_PRICE_ID:process.env.STRIPE_PLUS_MONTHLY_PRICE_ID;
  if(!priceId) return NextResponse.json({error:"Subscription pricing is not configured yet."},{status:503});

  try {
    const stripe=getStripe();
    const session=await stripe.checkout.sessions.create({
      mode:"subscription",
      line_items:[{price:priceId,quantity:1}],
      customer_email:user.email,
      client_reference_id:user.id,
      metadata:{supabase_user_id:user.id},
      subscription_data:{metadata:{supabase_user_id:user.id}},
      success_url:`${process.env.NEXT_PUBLIC_SITE_URL}/dashboard?checkout=success`,
      cancel_url:`${process.env.NEXT_PUBLIC_SITE_URL}/pricing?checkout=cancelled`
    });
    return NextResponse.json({url:session.url});
  } catch {
    return NextResponse.json({error:"Unable to start checkout."},{status:500});
  }
}
