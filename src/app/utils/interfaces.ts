export interface User {
  id: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN" | "COACH"; // reflect Role enum
  updatedAt?: Date;
  metrics?: any[];        // you can type Metrics later
  preferences?: any;      // you can type Preferences later
  goals?: any[];          // type Goal[] later
  dietPlans?: any[];      // type DietPlan[] later
  completedOnboarding?: boolean; // frontend flag
}
