using HallBooking.Domain.Entities;
using HallBooking.Domain.Enums;
using Microsoft.EntityFrameworkCore;

namespace HallBooking.Infrastructure.Data;

public static class DbInitializer
{
    public static void Seed(ApplicationDbContext context)
    {
        SeedUsers(context);
        SeedHalls(context);
        context.SaveChanges();
    }

    private static void SeedUsers(ApplicationDbContext context)
    {
        if (context.Users.Any()) return;

        var adminId = Guid.Parse("a1b2c3d4-e5f6-7890-abcd-ef1234567890");
        var ownerId = Guid.Parse("b2c3d4e5-f6a7-8901-bcde-f12345678901");
        var customerId = Guid.Parse("c3d4e5f6-a7b8-9012-cdef-123456789012");

        var admin = new User
        {
            Id = adminId,
            Name = "Admin",
            Email = "admin@hall.com",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("admin@123"),
            PhoneNumber = "9999999999",
            Role = Role.Admin
        };

        var owner = new User
        {
            Id = ownerId,
            Name = "Grand Hall Owner",
            Email = "owner@hall.com",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("owner@123"),
            PhoneNumber = "8888888888",
            Role = Role.HallOwner
        };

        var customer = new User
        {
            Id = customerId,
            Name = "Sample Customer",
            Email = "customer@hall.com",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("customer@123"),
            PhoneNumber = "7777777777",
            Role = Role.Customer
        };

        context.Users.AddRange(admin, owner, customer);
    }

    private static void SeedHalls(ApplicationDbContext context)
    {
        if (context.Halls.Any()) return;

        var ownerId = context.Users
            .Where(u => u.Email == "owner@hall.com" || u.Email == "chiran@hall.com")
            .Select(u => u.Id)
            .FirstOrDefault();

        if (ownerId == Guid.Empty)
            ownerId = context.Users
                .Where(u => u.Role == Role.HallOwner)
                .Select(u => u.Id)
                .FirstOrDefault();

        if (ownerId == Guid.Empty) return;

        var halls = new List<Hall>
        {
            new()
            {
                Id = Guid.Parse("d4e5f6a7-b8c9-0123-def4-567890123456"),
                Name = "Grand Palace Hall",
                Description = "A spacious hall perfect for weddings and large corporate events with modern amenities.",
                Capacity = 500,
                PricePerDay = 75000m,
                State = "Tamil Nadu",
                City = "Chennai",
                FullAddress = "12, Mount Road, Anna Salai, Chennai - 600002",
                Latitude = 13.0827,
                Longitude = 80.2707,
                ImageUrl = "https://picsum.photos/seed/grand/800/600",
                OwnerId = ownerId,
                IsApprovedByAdmin = true
            },
            new()
            {
                Id = Guid.Parse("e5f6a7b8-c9d0-1234-ef56-789012345678"),
                Name = "Emerald Garden Resort",
                Description = "Beautiful garden venue with outdoor and indoor spaces for intimate gatherings.",
                Capacity = 200,
                PricePerDay = 35000m,
                State = "Karnataka",
                City = "Bangalore",
                FullAddress = "45, MG Road, Indiranagar, Bangalore - 560038",
                Latitude = 12.9716,
                Longitude = 77.5946,
                ImageUrl = "https://picsum.photos/seed/emerald/800/600",
                OwnerId = ownerId,
                IsApprovedByAdmin = true
            },
            new()
            {
                Id = Guid.Parse("f6a7b8c9-d0e1-2345-f678-901234567890"),
                Name = "Royal Convention Center",
                Description = "Premium convention center with state-of-the-art audio-visual equipment and catering.",
                Capacity = 1000,
                PricePerDay = 120000m,
                State = "Maharashtra",
                City = "Mumbai",
                FullAddress = "88, Western Express Highway, Andheri East, Mumbai - 400069",
                Latitude = 19.1136,
                Longitude = 72.8697,
                ImageUrl = "https://picsum.photos/seed/royal/800/600",
                OwnerId = ownerId,
                IsApprovedByAdmin = true
            },
            new()
            {
                Id = Guid.Parse("a7b8c9d0-e1f2-3456-7890-123456789abc"),
                Name = "Sunset Banquet Hall",
                Description = "Elegant banquet hall with rooftop terrace, perfect for birthday parties and receptions.",
                Capacity = 300,
                PricePerDay = 45000m,
                State = "Delhi",
                City = "New Delhi",
                FullAddress = "22, Rajpath Road, Connaught Place, New Delhi - 110001",
                Latitude = 28.6139,
                Longitude = 77.2090,
                ImageUrl = "https://picsum.photos/seed/sunset/800/600",
                OwnerId = ownerId,
                IsApprovedByAdmin = false
            },
            new()
            {
                Id = Guid.Parse("b8c9d0e1-f2a3-4567-8901-23456789abcd"),
                Name = "Lakeside Conference Hall",
                Description = "Serene lakeside venue ideal for corporate offsites and conferences.",
                Capacity = 150,
                PricePerDay = 25000m,
                State = "Telangana",
                City = "Hyderabad",
                FullAddress = "5, Tank Bund Road, Hussain Sagar, Hyderabad - 500080",
                Latitude = 17.3850,
                Longitude = 78.4867,
                ImageUrl = "https://picsum.photos/seed/lakeside/800/600",
                OwnerId = ownerId,
                IsApprovedByAdmin = true
            }
        };

        context.Halls.AddRange(halls);
    }
}
