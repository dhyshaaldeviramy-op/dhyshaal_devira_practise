using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using StudentManagementSystem.Data;
using StudentManagementSystem.Models;

namespace StudentManagementSystem.Controllers
{
  [Route("api/[controller]")]
  [ApiController]
  public class StudentController : ControllerBase
  {
    private readonly AppDbContext _context;

    public StudentController(AppDbContext context)
    {
      _context = context;
    }

    // ➕ Add
    [HttpPost]
    public IActionResult Add(Student student)
    {
      _context.Students.Add(student);
      _context.SaveChanges();
      return Ok(student);
    }

    // 📄 Get All
    [HttpGet]
    public IActionResult GetAll()
    {
      return Ok(_context.Students.ToList());
    }

    // ✏️ Edit
    [HttpPut("{id}")]
    public IActionResult Update(int id, Student updatedStudent)
    {
      var student = _context.Students.Find(id);
      if (student == null) return NotFound();

      student.Name = updatedStudent.Name;
      student.Email = updatedStudent.Email;
      student.Course = updatedStudent.Course;
      student.Age = updatedStudent.Age;

      _context.SaveChanges();
      return Ok(student);
    }

    // ❌ Delete
    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
      var student = _context.Students.Find(id);
      if (student == null) return NotFound();

      _context.Students.Remove(student);
      _context.SaveChanges();
      return Ok("Deleted");
    }
  }
}
