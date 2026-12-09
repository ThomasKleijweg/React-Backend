using React_Backend.Data;
using React_Backend.Models;
using React_Backend.Dtos;

namespace React_Backend.Services;

public class BlogService
{
    private readonly PortfolioDbContext _context;

    public BlogService(PortfolioDbContext context) {
        _context = context;
    }
    
    public List<BlogpostDto> GetAllBlogs() {
        return _context.Blogs.Select(blog => new BlogpostDto
        {
            Id = blog.Id,
            Title = blog.Name,
            Content = blog.Content,
            Date = blog.Date
        }).ToList();
    }

    public BlogpostDto AddBlog(BlogpostDto blog) {
        var newBlog = new Blog
        {
            Name = blog.Title,
            Content = blog.Content,
            Date = blog.Date
        };

        _context.Blogs.Add(newBlog);
        _context.SaveChanges();

        return blog;
    }

    public BlogpostDto? GetBlogById(int id)
    {
        var blog = _context.Blogs.Find(id);
        if (blog == null)
        {
            return null;
        }

        return new BlogpostDto
        {
            Id = blog.Id,
            Title = blog.Name,
            Content = blog.Content,
            Date = blog.Date
        };
    }

    public BlogpostDto? UpdateBlog(int id, BlogpostDto blog)
    {
        var existingBlog = _context.Blogs.Find(id);
        if (existingBlog == null)
        {
            return null;
        }

        if (blog.Title != null)
        {
            existingBlog.Name = blog.Title;
        }
        if (blog.Content != null)
        {
            existingBlog.Content = blog.Content;
        }
        existingBlog.Date = blog.Date;

        _context.SaveChanges();

        return new BlogpostDto
        {
            Id = existingBlog.Id,
            Title = existingBlog.Name,
            Content = existingBlog.Content,
            Date = existingBlog.Date
        };
    }

    public bool DeleteBlog(int id)
    {
        var blog = _context.Blogs.Find(id);
        if (blog == null)
        {
            return false;
        }

        _context.Blogs.Remove(blog);
        _context.SaveChanges();

        return true;
    }
}