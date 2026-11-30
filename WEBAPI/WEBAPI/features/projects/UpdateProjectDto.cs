namespace WEBAPI.Features.Projects;

public class UpdateProjectDto
{
    public string Titel { get; set; } = string.Empty;
    public string Beschrijving { get; set; } = string.Empty;
    public string Categorie { get; set; } = string.Empty;
    public string GitHubUrl { get; set; } = string.Empty;
    public string? AfbeeldingUrl { get; set; }
    public DateTime Datum { get; set; }
}