using LevelingFit.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Text;

namespace LevelingFit.Domain.Entities
{
    public class WorkoutSession
    {
        public Guid SessionId { get; set; }
        public Guid UserId { get; set; }
        public Guid? PlanId { get; set; }                
        public int? DayNo { get; set; }                  
        public DateTime StartedAt { get; set; }
        public DateTime? EndedAt { get; set; }
        public SessionStatus Status { get; set; }
        public int TotalReps { get; set; }               
        public double AvgFormAccuracy { get; set; }      

        
        public TimeSpan? Duration => EndedAt - StartedAt;

        public User User { get; set; } = null!;
        public WorkoutDay? WorkoutDay { get; set; }
    }
}
