using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using WEBAPI.Data;
using WEBAPI.Data.Entities;

namespace WEBAPI.Features.Contact;

public record CreateContactBerichtDto(string Bericht);

public record ContactBerichtDto(
    int Id,
    string UserId,
    string AfzenderEmail,
    string Bericht,
    DateTime VerzondenOp
);

public static class ContactEndpoints
{
    public static void MapContactEndpoints(this IEndpointRouteBuilder routes)
    {
        var group = routes.MapGroup("/api/contact").WithTags("Contact");

        // 1. POST bericht versturen (elke ingelogde gebruiker)
        group.MapPost("/", async (CreateContactBerichtDto dto, ClaimsPrincipal user, PortfolioDBContext db) =>
        {
            if (string.IsNullOrWhiteSpace(dto.Bericht) || dto.Bericht.Trim().Length < 10)
            {
                return Results.BadRequest(new { bericht = "Het bericht moet minimaal 10 tekens bevatten." });
            }

            var userId = user.FindFirstValue(ClaimTypes.NameIdentifier) ?? string.Empty;
            var email = user.FindFirstValue(ClaimTypes.Email) ?? user.Identity?.Name ?? "Onbekend";

            var nieuwBericht = new ContactBericht
            {
                UserId = userId,
                AfzenderEmail = email,
                Bericht = dto.Bericht.Trim(),
                VerzondenOp = DateTime.UtcNow
            };

            db.ContactBerichten.Add(nieuwBericht);
            await db.SaveChangesAsync();

            return Results.Created($"/api/contact/{nieuwBericht.Id}", new { bericht = "Je bericht is succesvol verstuurd!" });
        })
        .RequireAuthorization();

        // 2. GET alle berichten ophalen (alleen Admin)
        group.MapGet("/", async (PortfolioDBContext db) =>
        {
            var berichten = await db.ContactBerichten
                .OrderByDescending(b => b.VerzondenOp)
                .Select(b => new ContactBerichtDto(
                    b.Id,
                    b.UserId,
                    b.AfzenderEmail,
                    b.Bericht,
                    b.VerzondenOp
                ))
                .ToListAsync();

            return Results.Ok(berichten);
        })
        .RequireAuthorization(policy => policy.RequireRole("Admin"));

        // 3. DELETE bericht verwijderen (alleen Admin)
        group.MapDelete("/{id:int}", async (int id, PortfolioDBContext db) =>
        {
            var item = await db.ContactBerichten.FindAsync(id);
            if (item is null) return Results.NotFound();

            db.ContactBerichten.Remove(item);
            await db.SaveChangesAsync();

            return Results.NoContent();
        })
        .RequireAuthorization(policy => policy.RequireRole("Admin"));
    }
}