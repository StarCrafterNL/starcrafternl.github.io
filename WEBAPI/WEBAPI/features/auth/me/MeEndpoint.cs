using System.Security.Claims;
using Microsoft.AspNetCore.Identity;

namespace WEBAPI.Features.Auth;

public static class MeEndpoint
{
    public static void MapMeEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapGet("/api/auth/me", async (
            ClaimsPrincipal user,
            UserManager<IdentityUser> userManager) =>
        {
            if (user.Identity?.IsAuthenticated != true)
            {
                return Results.Unauthorized();
            }

            var huidigeGebruiker = await userManager.GetUserAsync(user);
            if (huidigeGebruiker is null)
            {
                return Results.Unauthorized();
            }

            var rollen = await userManager.GetRolesAsync(huidigeGebruiker);

            return Results.Ok(new
            {
                Email = huidigeGebruiker.Email,
                Rol = rollen.FirstOrDefault() ?? "Gast"
            });
        });
    }
}