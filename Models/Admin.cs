using System.ComponentModel.DataAnnotations;

namespace StudentManagementSystem.Models
{
  public class Admin
  {
    [Key]
    public int Id { get; set; }
    public string Username { get; set; }
    public string Password {  get; set; }
  }
}
