using React_Backend.Data;
using React_Backend.Models;
using React_Backend.Dtos;

namespace React_Backend.Services;

public class ProjectService
{
    private readonly PortfolioDbContext _context;

    public ProjectService(PortfolioDbContext context) {
        _context = context;
    }
    
    public List<ProjectDto> GetAllProjects() {
        return _context.Projects.Select(project => new ProjectDto
        {
            Id = project.Id,
            Title = project.Title,
            Description = project.Description,
            Category = project.Category,
            GitHubUrl = project.GitHubUrl,
            Date = project.Date
        }).ToList();
    }

    public ProjectDto AddProject(ProjectDto project) {
        var newProject = new Project
        {
            Title = project.Title,
            Description = project.Description,
            Category = project.Category,
            GitHubUrl = project.GitHubUrl,
            Date = project.Date
        };

        _context.Projects.Add(newProject);
        _context.SaveChanges();

        return project;
    }

    public ProjectDto? GetProjectById(int id)
    {
        var project = _context.Projects.Find(id);
        if (project == null)
        {
            return null;
        }

        return new ProjectDto
        {
            Id = project.Id,
            Title = project.Title,
            Description = project.Description,
            Category = project.Category,
            GitHubUrl = project.GitHubUrl,
            Date = project.Date
        };
    }

    public ProjectDto? UpdateProject(int id, ProjectDto project)
    {
        var existingProject = _context.Projects.Find(id);
        if (existingProject == null)
        {
            return null;
        }

        if (project.Title != null)
        {
            existingProject.Title = project.Title;
        }
        if (project.Description != null)
        {
            existingProject.Description = project.Description;
        }
        if (project.Category != null)
        {
            existingProject.Category = project.Category;
        }
        if (project.GitHubUrl != null)
        {
            existingProject.GitHubUrl = project.GitHubUrl;
        }

        existingProject.Date = project.Date;

        _context.SaveChanges();

        return new ProjectDto
        {
            Id = existingProject.Id,
            Title = existingProject.Title,
            Description = existingProject.Description,
            Category = existingProject.Category,
            GitHubUrl = existingProject.GitHubUrl,
            Date = existingProject.Date
        };
    }

    public bool DeleteProject(int id)
    {
        var project = _context.Projects.Find(id);
    
        if (project == null)
        {
            return false;
        }

        _context.Projects.Remove(project);
        _context.SaveChanges();

        return true;
    }
}