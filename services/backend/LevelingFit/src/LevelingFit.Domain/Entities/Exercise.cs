using LevelingFit.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Text;

namespace LevelingFit.Domain.Entities
{
    public class Exercise
    {
        public int ExerciseId { get; set; }
        public string Name { get; set; } = string.Empty;
        public DifficultyLevel Difficulty { get; set; }
        public string? DemoUrl { get; set; }
        public string InstructionsEn { get; set; } = string.Empty;
        public bool IsActive { get; set; }

        public ICollection<WorkoutDayExercise> WorkoutDays { get; set; } = new List<WorkoutDayExercise>();
    }
}
