using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using React_Backend.Data;
using React_Backend.Services;
using React_Backend.Models;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();

builder.Services.AddScoped<ProjectService>();
builder.Services.AddScoped<BlogService>();

builder.Services.AddDbContext<PortfolioDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection")));
        
builder.Services
    .AddIdentity<ApplicationUser, IdentityRole>()
    .AddEntityFrameworkStores<PortfolioDbContext>()
    .AddDefaultTokenProviders();

builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("CanEdit", policy =>
        policy.RequireRole("Editor", "Admin"));
});

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

//Swagger
builder.Services.AddSwaggerGen(c =>
{
c.SwaggerDoc("v1", new Microsoft.OpenApi.OpenApiInfo
    {
        Title = "React Backend API",
        Version = "v1"
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    using (var scope = app.Services.CreateScope())
    {
        var services = scope.ServiceProvider;

        var roleManager =
            services.GetRequiredService<RoleManager<IdentityRole>>();

        var userManager =
            services.GetRequiredService<UserManager<ApplicationUser>>();

        string[] roles = { "Gast", "Editor", "Admin" };

        foreach (var role in roles)
        {
            if (!await roleManager.RoleExistsAsync(role))
            {
                await roleManager.CreateAsync(new IdentityRole(role));
            }
        }

        var testUsers = new[]
        {
            new
            {
                UserName = "testeditor",
                Email = "testeditor@example.com",
                Role = "Editor",
                Password = builder.Configuration["TestUsers:Editor:Password"]
            },
            new
            {
                UserName = "testadmin",
                Email = "testadmin@example.com",
                Role = "Admin",
                Password = builder.Configuration["TestUsers:Admin:Password"]
            }
        };

        foreach (var testUser in testUsers)
        {
            if (string.IsNullOrWhiteSpace(testUser.Password))
            {
                throw new InvalidOperationException(
                    $"Geen testwachtwoord ingesteld voor {testUser.UserName}.");
            }

            var user = await userManager.FindByNameAsync(testUser.UserName);

            if (user == null)
            {
                user = new ApplicationUser
                {
                    UserName = testUser.UserName,
                    Email = testUser.Email
                };

                var result = await userManager.CreateAsync(
                    user, testUser.Password);

                if (!result.Succeeded)
                {
                    throw new InvalidOperationException(
                        string.Join(", ", result.Errors.Select(e => e.Description)));
                }
            }

            if (!await userManager.IsInRoleAsync(user, testUser.Role))
            {
                await userManager.AddToRoleAsync(user, testUser.Role);
            }
        }
    }
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "React Backend API v1");
    });
}

app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
