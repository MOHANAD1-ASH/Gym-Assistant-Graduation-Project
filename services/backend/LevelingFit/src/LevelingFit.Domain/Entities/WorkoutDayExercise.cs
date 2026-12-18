using System;
using System.Collections.Generic;
using System.Text;

namespace LevelingFit.Domain.Entities
{
    public class WorkoutDayExercise
    {
        public Guid PlanId { get; set; }
        public int DayNo { get; set; }
        public int ExerciseId { get; set; }
        public int Sets { get; set; }
        public int Reps { get; set; }
        public int OrderNo { get; set; }                 

        public WorkoutDay WorkoutDay { get; set; } = null!;
        public Exercise Exercise { get; set; } = null!;
    }
}
