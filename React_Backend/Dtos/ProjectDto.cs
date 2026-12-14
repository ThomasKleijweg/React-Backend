
using System.ComponentModel.DataAnnotations;

namespace React_Backend.Dtos;

public class ProjectDto
{
    public int Id { get; set; }

    [Required(ErrorMessage = "Een titel is verplicht.")]
    [StringLength(100, ErrorMessage = "De titel mag maximaal 100 tekens bevatten.")]
    public string Title { get; set; }

    [Required(ErrorMessage = "Een beschrijving is verplicht.")]
    public string Description { get; set; }

    [Required(ErrorMessage = "Een categorie is verplicht.")]
    public string Category { get; set; }

    [Required(ErrorMessage = "Een GitHub URL is verplicht.")]
    [Url(ErrorMessage = "Vul een geldige GitHub-URL in.")]
    public string GitHubUrl { get; set; }

    [Required(ErrorMessage = "Een datum is verplicht.")]
    public DateTime Date { get; set; }
}
