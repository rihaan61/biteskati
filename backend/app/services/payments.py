import stripe
from app.config import settings

if settings.STRIPE_API_KEY:
    stripe.api_key = settings.STRIPE_API_KEY

class PaymentService:
    def create_payment_intent(self, amount_cents: int, currency: str = "inr"):
        if not settings.STRIPE_API_KEY:
            # In dev without Stripe, simulate intent
            return {"client_secret": "test_secret", "id": "pi_test"}
        intent = stripe.PaymentIntent.create(amount=amount_cents, currency=currency, automatic_payment_methods={"enabled": True})
        return intent

payment_service = PaymentService()
