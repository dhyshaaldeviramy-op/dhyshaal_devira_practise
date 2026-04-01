using System.ComponentModel.DataAnnotations;

namespace StudentManagementSystem.Models
{
  public class Student
  {
    [Key]
    public int Id { get; set; }
    [Required]
    public string Name { get; set; }

    public string Email {  get; set; }

    public string Course {  get; set; }

    public int Age {  get; set; }
  }
}
