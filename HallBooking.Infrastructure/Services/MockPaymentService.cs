using HallBooking.Application.Interfaces;

namespace HallBooking.Infrastructure.Services;

public class MockPaymentService : IPaymentService
{
    public Task<string> CreatePaymentOrderAsync(decimal amount, string currency, string receiptId)
    {
        return Task.FromResult($"mock_order_{Guid.NewGuid().ToString("N").Substring(0, 8)}");
    }

    public Task<bool> VerifyPaymentSignatureAsync(string orderId, string paymentId, string signature)
    {
        return Task.FromResult(true);
    }
}
