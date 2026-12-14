using Microsoft.AspNetCore.Mvc;
using React_Backend.Models;
using React_Backend.Services;
using React_Backend.Dtos;
using Microsoft.AspNetCore.Authorization;

namespace React_Backend.Controllers;

[Route("[controller]")]
[ApiController]
public class ProjectController : ControllerBase
{

    private readonly ProjectService _projectService;

    public ProjectController(ProjectService projectService)
    {
        _projectService = projectService;
    }

    [HttpGet]
    public List<ProjectDto> GetAllProjects()
    {
        return _projectService.GetAllProjects();
    }

    [HttpGet("{id}")]
    public ActionResult<ProjectDto> GetProjectById(int id)
    {
        var project = _projectService.GetProjectById(id);

        if (project == null)
        {
            return NotFound();
        }

        return Ok(project);

    }

    [HttpPost]
    [Authorize(Policy = "CanEdit")]
    public ProjectDto AddProject(ProjectDto project)
    {
        return _projectService.AddProject(project);
    }


    [HttpPut("{id}")]
    [Authorize(Policy = "CanEdit")]
    public ActionResult<ProjectDto> UpdateProject(int id, ProjectDto project)
    {
        var updatedProject = _projectService.UpdateProject(id, project);

        if (updatedProject == null)
        {
            return NotFound();
        }

        return Ok(updatedProject);
    }

    [HttpDelete("{id}")]
    [Authorize(Policy = "CanEdit")]
    public IActionResult DeleteProject(int id)
    {
        var project = _projectService.GetProjectById(id);

        if (project == null)
        {
            return NotFound();
        }

        _projectService.DeleteProject(id);

        return NoContent();
    }
}
