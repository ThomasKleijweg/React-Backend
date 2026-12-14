using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using React_Backend.Dtos;
using React_Backend.Models;

namespace React_Backend.Controllers;

[ApiController]
[Route("[controller]")]
public class AccountController : ControllerBase
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly SignInManager<ApplicationUser> _signInManager;

    public AccountController(
        UserManager<ApplicationUser> userManager,
        SignInManager<ApplicationUser> signInManager)
    {
        _userManager = userManager;
        _signInManager = signInManager;
    }

[HttpPost("register")]
public async Task<IActionResult> Register(RegistrationDto dto)
{
    var user = new ApplicationUser
    {
        UserName = dto.UserName,
        Email = dto.Email
    };

    var result = await _userManager.CreateAsync(user, dto.Password);

    if (!result.Succeeded)
    {
        return BadRequest(result.Errors);
    }

    await _userManager.AddToRoleAsync(user, "Gast");

    return Ok("Gebruiker succesvol geregistreerd.");
}

[HttpPost("login")]
public async Task<IActionResult> Login(LoginDto dto)
{
    var result = await _signInManager.PasswordSignInAsync(
        dto.UserName,
        dto.Password,
        isPersistent: false,
        lockoutOnFailure: false);

    if (!result.Succeeded)
    {
        return Unauthorized("Gebruikersnaam of wachtwoord is onjuist.");
    }

    return Ok("Succesvol ingelogd.");
}


[HttpPost("logout")]
public async Task<IActionResult> Logout()
{
    await _signInManager.SignOutAsync();

    return Ok("Succesvol uitgelogd.");
}


[HttpGet("me")]
public async Task<IActionResult> Me()
{
    if (!User.Identity?.IsAuthenticated ?? true)
    {
        return Unauthorized();
    }

    var user = await _userManager.GetUserAsync(User);

    if (user == null)
    {
        return Unauthorized();
    }

    var roles = await _userManager.GetRolesAsync(user);

    return Ok(new
    {
        userName = user.UserName,
        email = user.Email,
        roles = roles
    });
}

}
