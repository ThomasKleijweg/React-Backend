using Microsoft.AspNetCore.Mvc;
using React_Backend.Models;
using React_Backend.Services;
using React_Backend.Dtos;
using Microsoft.AspNetCore.Authorization;

namespace React_Backend.Controllers;

[Route("[controller]")]
[ApiController]

public class BlogController : ControllerBase
{
    private readonly BlogService _blogService;

    public BlogController(BlogService blogService)
    {
        _blogService = blogService;
    }

    [HttpGet]
    public List<BlogpostDto> GetAllBlogs()
    {
        return _blogService.GetAllBlogs();
    }

    [HttpGet("{id}")]
    public ActionResult<BlogpostDto> GetBlogById(int id)
    {
        var blog = _blogService.GetBlogById(id);
        if (blog == null)
        {
            return NotFound();
        }
        return blog;
    }

    [HttpPost]
    [Authorize(Policy = "CanEdit")]
    public BlogpostDto AddBlog(BlogpostDto blog)
    {
        return _blogService.AddBlog(blog);
    }

    [HttpPut("{id}")]
    [Authorize(Policy = "CanEdit")]
    public ActionResult<BlogpostDto> UpdateBlog(int id, BlogpostDto blog)
    {
        var updatedBlog = _blogService.UpdateBlog(id, blog);
        if (updatedBlog == null)
        {
            return NotFound();
        }
        return updatedBlog;
    }

    [HttpDelete("{id}")]
    [Authorize(Policy = "CanEdit")]
    public ActionResult DeleteBlog(int id)
    {
        var deleted = _blogService.DeleteBlog(id);
        if (!deleted)
        {
            return NotFound();
        }
        return NoContent();
    }
}
