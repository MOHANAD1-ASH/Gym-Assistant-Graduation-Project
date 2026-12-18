using LevelingFit.Domain.Enums;
using Microsoft.VisualBasic;
using System;
using System.Collections.Generic;
using System.Text;

namespace LevelingFit.Domain.Entities
{
    public class User
    {
        public Guid UserId { get; set; }
        public string Name { get; set; }
        public DifficultyLevel Level { get; set; }
        public AuthProvider AuthProvider { get; set; }
        public string Email { get; set; } = string.Empty;
        public string PasswordHash { get; set; } = string.Empty;
        public Goal Goal { get; set; }
        public DateOnly BirthDate { get; set; }
        public double Height { get; set; }
        public string language { get; set; } = "en";
        public DateTime CreatedAT { get; set; } = DateTime.UtcNow;
        public Gender Gender { get; set; }
        public ActivityLevel ActivityLevel { get; set; }

        public int GetAge(DateOnly today)
        {  
            var age = today.Year - BirthDate.Year;
            if (BirthDate > today.AddYears(-age)) age--;
            return age;
        }

        public ICollection<UserWorkoutDay> AvailableWorkoutDays { get; set; } = new List<UserWorkoutDay>();
        public ICollection<UserMedicalCondition> MedicalConditions { get; set; } = new List<UserMedicalCondition>();
        public ICollection<Injury> Injuries { get; set; } = new List<Injury>();
        public ICollection<InBodyRecord> InBodyRecords { get; set; } = new List<InBodyRecord>();
        public ICollection<NutritionTarget> NutritionTargets { get; set; } = new List<NutritionTarget>();
        public ICollection<Meal> Meals { get; set; } = new List<Meal>();
        public ICollection<WorkoutPlan> WorkoutPlans { get; set; } = new List<WorkoutPlan>();
        public ICollection<WorkoutSession> WorkoutSessions { get; set; } = new List<WorkoutSession>();
        public ICollection<Conversation> Conversations { get; set; } = new List<Conversation>();
        public ICollection<UserStreak> Streaks { get; set; } = new List<UserStreak>();
        public ICollection<Notification> Notifications { get; set; } = new List<Notification>();
        public ICollection<NotificationPreference> NotificationPreferences { get; set; } = new List<NotificationPreference>();

    }
}
