import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(request) {
  try {
    const body = await request.json();
    const amount = Number(body.amount);
    const provider = body.provider;
    const frequency = body.frequency === 'monthly' ? 'monthly' : 'once';
    const recipientId = String(body.recipientId || 'general').slice(0, 64);

    if (!Number.isFinite(amount) || amount < 5000 || amount > 500000000) {
      return NextResponse.json(
        { error: 'Xayriya summasi 5 000 so‘mdan 500 000 000 so‘mgacha bo‘lishi kerak.' },
        { status: 400 }
      );
    }

    if (provider !== 'click' && provider !== 'payme') {
      return NextResponse.json(
        { error: 'Noto‘g‘ri to‘lov tizimi tanlandi.' },
        { status: 400 }
      );
    }

    const donationId = `EA-${Date.now()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const returnUrl = `${siteUrl}/?donation=${donationId}&status=success`;

    if (provider === 'payme') {
      const merchantId = process.env.PAYME_MERCHANT_ID;
      if (!merchantId) {
        return NextResponse.json(
          { error: 'Payme sozlamalari serverda kiritilmagan (PAYME_MERCHANT_ID).' },
          { status: 500 }
        );
      }

      const amountInTiyin = Math.round(amount * 100);
      const rawParams = [
        `m=${merchantId}`,
        `ac.order_id=${donationId}`,
        `ac.recipient_id=${recipientId}`,
        `ac.frequency=${frequency}`,
        `a=${amountInTiyin}`,
        `c=${encodeURIComponent(returnUrl)}`
      ].join(';');

      const encodedParams = Buffer.from(rawParams, 'utf-8').toString('base64');
      const checkoutUrl = `https://checkout.paycom.uz/${encodedParams}`;

      return NextResponse.json({
        donationId,
        provider: 'payme',
        checkoutUrl
      });
    }

    const clickMerchantId = process.env.CLICK_MERCHANT_ID;
    const clickServiceId = process.env.CLICK_SERVICE_ID;

    if (!clickMerchantId || !clickServiceId) {
      return NextResponse.json(
        { error: 'Click sozlamalari serverda kiritilmagan (CLICK_MERCHANT_ID / CLICK_SERVICE_ID).' },
        { status: 500 }
      );
    }

    const clickUrl = new URL('https://my.click.uz/services/pay');
    clickUrl.searchParams.set('service_id', clickServiceId);
    clickUrl.searchParams.set('merchant_id', clickMerchantId);
    clickUrl.searchParams.set('amount', String(Math.round(amount)));
    clickUrl.searchParams.set('transaction_param', donationId);
    clickUrl.searchParams.set('return_url', returnUrl);

    return NextResponse.json({
      donationId,
      provider: 'click',
      checkoutUrl: clickUrl.toString()
    });
  } catch {
    return NextResponse.json(
      { error: 'To‘lov havolasini yaratishda kutilmagan xatolik yuz berdi.' },
      { status: 500 }
    );
  }
}
