using System;
using System.Collections.Generic;
using System.Text;

namespace LevelingFit.Domain.Entities
{
    public class MedicalCondition
    {
        public int ConditionId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string? Description { get; set; }

        public ICollection<UserMedicalCondition> Users { get; set; } = new List<UserMedicalCondition>();
    }
}
