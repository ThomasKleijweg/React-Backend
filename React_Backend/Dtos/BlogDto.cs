using System.ComponentModel.DataAnnotations;

namespace React_Backend.Dtos;

public class BlogpostDto
{
    public int Id { get; set; }
     [Required(ErrorMessage = "Een titel is verplicht.")]
    [StringLength(100, ErrorMessage = "De titel mag maximaal 100 tekens bevatten.")]
    public string Title { get; set; }

    [Required(ErrorMessage = "De inhoud is verplicht.")]
    public string Content { get; set; }

    [Required(ErrorMessage = "Een datum is verplicht.")]
    public DateTime Date { get; set; }
}