using Microsoft.AspNetCore.Identity;

namespace WEBAPI.Features.Auth;

public static class LogoutEndpoint
{
    public static void MapLogoutEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapPost("/api/auth/logout", async (
            SignInManager<IdentityUser> signInManager) =>
        {
            await signInManager.SignOutAsync();
            return Results.Ok(new { Bericht = "Succesvol uitgelogd." });
        });
    }
}