## Activity 1: Understanding request flow
Prompt: Explain how a POST /api/tickets request flows through this project...
Code0: Form → App.jsx → api.js → route → controller → model → MongoDB samjhaya.
Verification: vite.config.js check kiya. Proxy wala claim galat tha;
app CORS ke saath direct port 5000 call karti hai.
Code0 ne errorHandler.js bhi miss kiya.
Result: Request flow samajh aaya aur AI ki galti pakdi.
## Activity 2: Code review
Prompt: Review ticketController.js and errorHandler.js for bugs and edge cases.
Code0: Query filter, empty update, null body, empty string jaise issues bataye.
Verification: PowerShell se API test ki. Empty string wala claim galat nikla,
API title aur description dono reject karti hai.
Result: Filter validation aur empty update check add kiya (Claude ki help se). Tests pass.
## Activity 3: Dashboard component
Prompt: Create a DashboardStats component and use it in App.jsx...
Code0: Component, CSS aur App.jsx change suggest kiya.
Verification: Status filter lagake test kiya. Code0 filtered list pass kar raha
tha, jisse counts galat ho rahe the (Claude ne code review me point kiya).
Result: tickets={all} kiya; dashboard ab hamesha total counts dikhata hai.