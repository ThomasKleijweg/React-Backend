using Microsoft.EntityFrameworkCore;
using React_Backend.Models;

namespace React_Backend.Data;

public class PortfolioDbContext : DbContext
{
    public PortfolioDbContext(DbContextOptions<PortfolioDbContext> options)
        : base(options)
    {
    }

    public DbSet<Project> Projects { get; set; }
    public DbSet<Blog> Blogs { get; set; }
}