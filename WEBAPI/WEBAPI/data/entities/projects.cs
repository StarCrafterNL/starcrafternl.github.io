namespace WEBAPI.Data.Entities;

public class Projects
{
    public int Id { get; set; }
    public string Titel { get; set; } = string.Empty;
    public string Beschrijving { get; set; } = string.Empty;
    public string Categorie { get; set; } = string.Empty;
    public string GitHubUrl { get; set; } = string.Empty;
    public string? AfbeeldingUrl { get; set; }
    public DateTime Datum { get; set; }
}