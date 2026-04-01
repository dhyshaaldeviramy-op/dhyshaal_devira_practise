using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using StudentManagementSystem.DTOs;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace StudentManagementSystem.Controllers
{
  [Route("api/[controller]")]
  [ApiController]
  public class AdminController : ControllerBase
  {
    private readonly IConfiguration _config;

    public AdminController(IConfiguration config)
    {
      _config = config;
    }

    // 🔐 Simple Login
    [HttpPost("login")]
    public IActionResult Login(LoginDto dto)
    {
      // Hardcoded credentials
      if (dto.Username != "admin" || dto.Password != "1234")
      {
        return Unauthorized("Invalid credentials");
      }

      var token = GenerateToken();

      return Ok(new { token });
    }

    // 🔑 Generate JWT Token
    private string GenerateToken()
    {
      var claims = new[]
      {
            new Claim(ClaimTypes.Name, "admin"),
            new Claim(ClaimTypes.Role, "Admin")
        };

      var key = new SymmetricSecurityKey(
          Encoding.UTF8.GetBytes(_config["Jwt:Key"])
      );

      var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

      var token = new JwtSecurityToken(
          issuer: _config["Jwt:Issuer"],
          claims: claims,
          expires: DateTime.Now.AddHours(2),
          signingCredentials: creds
      );

      return new JwtSecurityTokenHandler().WriteToken(token);
    }
  }
}
