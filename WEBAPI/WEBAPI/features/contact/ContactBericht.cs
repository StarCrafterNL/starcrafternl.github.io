namespace WEBAPI.Data.Entities;

public class ContactBericht
{
    public int Id { get; set; }
    public string UserId { get; set; } = string.Empty;
    public string AfzenderEmail { get; set; } = string.Empty;
    public string Bericht { get; set; } = string.Empty;
    public DateTime VerzondenOp { get; set; } = DateTime.UtcNow;
}