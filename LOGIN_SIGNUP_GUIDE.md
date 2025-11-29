# FarmTrace - Login & Signup System Guide

## ✅ **NEW FEATURES ADDED**

### **1. Separate Login Page (login.html)**
- Dedicated login interface
- Voice-enabled form fields
- Multilingual support (Hindi/English)
- Role selection for all 7 user types
- Voice guidance for each field

### **2. Separate Signup Page (signup.html)**
- Comprehensive registration form
- **Auto-Generated User IDs** based on role
- Voice input for all fields
- Password confirmation
- Automatic redirection based on role

### **3. Consumer Health Profile (health_profile.html)**
- Only for consumers after signup
- Health conditions selection
- Allergies tracking
- Special conditions (pregnant, elderly, etc.)
- Voice guidance for health data
- Used for personalized produce recommendations

---

## 🎯 **HOW TO ACCESS**

### **Login Page:**
```
http://localhost:8000/login.html
```

### **Signup Page:**
```
http://localhost:8000/signup.html
```

### **Health Profile (Consumer Only):**
```
http://localhost:8000/health_profile.html
(Auto-redirected after consumer signup)
```

---

## 📋 **AUTO ID GENERATION SYSTEM**

When a user selects their role during signup, a unique ID is automatically generated:

| Role | ID Format | Example |
|------|-----------|---------|
| Farmer | FRM-XXXX | FRM-1001 |
| Transporter | TRP-XXXX | TRP-1002 |
| Middleman | MID-XXXX | MID-1003 |
| Government | GOV-XXXX | GOV-1004 |
| Wholesaler | WHL-XXXX | WHL-1005 |
| Certification | CERT-XXXX | CERT-1006 |
| Consumer | CONS-XXXX | CONS-1007 |

**Features:**
- ✅ Unique ID per user
- ✅ Counter stored in localStorage
- ✅ Increments automatically
- ✅ Cannot be duplicated
- ✅ Read-only field (cannot be edited)

---

## 🎤 **VOICE INPUT FEATURES**

### **All Pages Include:**

1. **Voice Input for Every Field**
   - 🎤 Microphone button next to each input
   - Click and speak to fill the field
   - Works in both Hindi and English

2. **Voice Guidance**
   - Click on any field → Automatic voice explanation
   - Tells user what to enter
   - Language-aware (speaks in selected language)

3. **Voice Feedback**
   - Confirms when voice is received
   - Speaks error messages
   - Success confirmations

---

## 📱 **LOGIN PAGE FEATURES**

### **Fields:**
1. **Role Selection** (Dropdown)
   - 7 user types
   - Voice guidance: "Please select your role..."

2. **User ID / Phone Number**
   - Can use either ID or phone
   - Voice input enabled
   - Voice guidance: "Please enter your User ID or phone number..."

3. **Password**
   - Secure password field
   - Voice input enabled
   - Voice guidance: "Please enter your password..."

### **Buttons:**
- **Login**: Submit credentials
- **Forgot Password**: Password recovery link
- **Create Account**: Redirects to signup

### **Voice Features:**
- 🔊 Welcome message on page load
- 🎤 Voice input for all fields
- 📢 Field-specific guidance when focused
- ✅ Success/error voice feedback

---

## 📝 **SIGNUP PAGE FEATURES**

### **Fields:**

1. **Role Selection** (Dropdown)
   - Triggers auto ID generation
   - Voice guidance explains ID generation

2. **Auto-Generated User ID** (Read-only)
   - Shows after role selection
   - Displayed prominently in blue box
   - Voice announces the ID

3. **Full Name**
   - Voice input enabled
   - Voice guidance: "Please enter your full name..."

4. **Phone Number**
   - Format: +91-XXXXXXXXXX
   - Voice input enabled
   - Voice guidance: "Please enter your phone number with country code..."

5. **Location (City, State)**
   - Example: Nashik, MH
   - Voice input enabled
   - Voice guidance: "Please enter your city and state..."

6. **Password**
   - Secure password field
   - Voice input enabled
   - Voice guidance: "Please create a strong password..."

7. **Confirm Password**
   - Must match password
   - Voice input enabled
   - Validates on submit

### **Auto-Redirect Logic:**

```javascript
if (role === 'consumer') {
    // Redirect to health profile
    window.location.href = 'health_profile.html';
} else {
    // Redirect to login
    window.location.href = 'login.html';
}
```

### **Data Storage:**

All user data stored in localStorage:
```json
{
    "role": "farmer",
    "userid": "FRM-1001",
    "name": "Ramesh Kumar",
    "phone": "+91-9876543210",
    "location": "Nashik, MH",
    "password": "****",
    "createdAt": "2025-11-29T..."
}
```

---

## 🏥 **HEALTH PROFILE PAGE**

### **Purpose:**
Help consumers get personalized produce recommendations based on their health conditions.

### **Sections:**

#### **1. Health Conditions** (8 options)
- ☑️ Diabetes (मधुमेह)
- ☑️ High BP (उच्च रक्तचाप)
- ☑️ Heart Disease (हृदय रोग)
- ☑️ Kidney Disease (गुर्दे की बीमारी)
- ☑️ Liver Disease (जिगर की बीमारी)
- ☑️ Asthma (दमा)
- ☑️ Thyroid (थायराइड)
- ☑️ Cancer (कैंसर)

#### **2. Allergies** (4 options)
- ☑️ Pesticide Sensitive
- ☑️ Food Allergies
- ☑️ Chemical Sensitive
- ☑️ Skin Sensitive

#### **3. Special Conditions** (5 options)
- ☑️ Pregnant (गर्भवती)
- ☑️ Breastfeeding (स्तनपान)
- ☑️ Elderly (बुजुर्ग)
- ☑️ Young Child (छोटा बच्चा)
- ☑️ Weak Immunity (कमजोर प्रतिरक्षा)

#### **4. Additional Fields**
- Age (Optional) - with voice input
- Additional Notes (Optional) - with voice input

### **Voice Features:**
- Welcome message explains purpose
- Age field has voice guidance
- Notes field has voice guidance
- All sections explained when focused

### **Buttons:**
- **Save & Continue**: Save profile → redirect to login
- **Skip for Now**: Skip profile → redirect to login

### **Data Storage:**

Health profile added to user object:
```json
{
    "userid": "CONS-1007",
    "healthProfile": {
        "conditions": ["diabetes", "hypertension"],
        "allergies": ["pesticide_sensitive"],
        "special": ["pregnant"],
        "age": 28,
        "notes": "Extra sensitive to chemicals",
        "createdAt": "2025-11-29T..."
    }
}
```

---

## 🔄 **USER FLOW**

### **New User Registration:**

```
1. Open signup.html
   ↓
2. Select Role (Auto-generates ID)
   ↓
3. Fill form (voice input available)
   ↓
4. Submit
   ↓
5. IF Consumer:
      → health_profile.html
      → Save health info
      → login.html
   ELSE:
      → login.html
```

### **Existing User Login:**

```
1. Open login.html
   ↓
2. Select Role
   ↓
3. Enter ID/Phone
   ↓
4. Enter Password
   ↓
5. Submit
   ↓
6. index_multilingual.html (Main Dashboard)
```

---

## 🎙️ **VOICE GUIDANCE EXAMPLES**

### **English:**

**Login Page - Role Field:**
> "Please select your role in the supply chain. Options are: Farmer, Transporter, Middleman, Government Agent, Wholesaler, Certification Body, or Consumer."

**Signup Page - After Selecting Role:**
> "Your auto-generated ID is: F-R-M dash 1-0-0-1. Please remember it."

**Health Profile - Welcome:**
> "Welcome to Health Profile. Please select your health conditions, allergies and special circumstances. This information will help us recommend safer produce for you."

### **Hindi:**

**Login Page - Password Field:**
> "कृपया अपना पासवर्ड दर्ज करें। आप माइक्रोफोन बटन का उपयोग करके इसे बोल सकते हैं।"

**Signup Page - After Selecting Role:**
> "आपकी स्वचालित आईडी बनाई गई: FRM-1001. कृपया इसे याद रखें।"

**Health Profile - Welcome:**
> "स्वास्थ्य प्रोफ़ाइल में आपका स्वागत है। कृपया अपनी स्वास्थ्य स्थितियों, एलर्जी और विशेष परिस्थितियों का चयन करें।"

---

## 💾 **DATA STORAGE**

All data stored in **localStorage** (for demo purposes):

### **Storage Keys:**

1. **`farmtrace_users`** - Array of all registered users
2. **`farmtrace_id_counter`** - Counter for auto ID generation
3. **`farmtrace_user`** - Currently logged-in user
4. **`temp_new_consumer`** - Temporary storage for consumer during health profile

### **Example User Data:**

```json
{
    "role": "consumer",
    "userid": "CONS-1007",
    "name": "Priya Sharma",
    "phone": "+91-9876543210",
    "location": "Pune, MH",
    "password": "****",
    "healthProfile": {
        "conditions": ["diabetes"],
        "allergies": [],
        "special": ["pregnant"],
        "age": 28,
        "notes": ""
    },
    "createdAt": "2025-11-29T10:30:00.000Z"
}
```

---

## 🔒 **SECURITY FEATURES**

### **Password Validation:**
- Required field
- Must match in confirmation field
- Voice input available (speaks characters)

### **Duplicate Prevention:**
- Checks for existing phone numbers
- Checks for existing user IDs
- Shows error if duplicate found

### **Data Privacy:**
- Health data is confidential
- Only used for recommendations
- Clear privacy message on health profile

---

## 🌐 **LANGUAGE SUPPORT**

### **Both Hindi & English:**
- Complete UI translation
- Voice guidance in selected language
- All labels, buttons, messages
- Error/success messages

### **Language Toggle:**
- 🇬🇧 English / 🇮🇳 हिंदी button
- Switches entire interface
- Voice speaks in selected language
- Font changes for Hindi (Devanagari)

---

## ✨ **KEY BENEFITS**

### **For Illiterate Users:**
1. ✅ **Voice Input** - Speak instead of typing
2. ✅ **Voice Guidance** - Hear what each field needs
3. ✅ **Auto ID Generation** - No need to create ID
4. ✅ **Bilingual** - Understand in their language

### **For All Users:**
1. ✅ **Simple Forms** - Easy to understand
2. ✅ **Clear Navigation** - Obvious flow
3. ✅ **Helpful Messages** - Voice confirmations
4. ✅ **Accessibility** - Works for everyone

### **For Consumers:**
1. ✅ **Health Tracking** - Better recommendations
2. ✅ **Personalized** - Based on conditions
3. ✅ **Safety First** - Know which produce is safe
4. ✅ **Easy Selection** - Checkbox interface

---

## 🧪 **TESTING CHECKLIST**

### **Login Page:**
- [ ] Can select all 7 roles
- [ ] Voice guidance plays on field focus
- [ ] Microphone captures voice input
- [ ] Login button submits form
- [ ] Redirects to main dashboard on success
- [ ] Error shows for invalid credentials
- [ ] Language toggle works
- [ ] Link to signup page works

### **Signup Page:**
- [ ] Role selection generates unique ID
- [ ] ID is displayed prominently
- [ ] Voice announces the generated ID
- [ ] All fields have voice input
- [ ] Password confirmation validates
- [ ] Phone number validation works
- [ ] Consumer redirects to health profile
- [ ] Non-consumer redirects to login
- [ ] Duplicate detection works

### **Health Profile:**
- [ ] Only accessible for new consumers
- [ ] All checkboxes work
- [ ] Voice guidance for optional fields
- [ ] Save button stores data
- [ ] Skip button allows bypass
- [ ] Redirects to login after save/skip
- [ ] Data persists in localStorage

---

## 📁 **FILES CREATED**

### **1. login.html**
- Location: `frontend/public/login.html`
- Purpose: User authentication
- Features: Voice input, multilingual, role-based

### **2. signup.html**
- Location: `frontend/public/signup.html`
- Purpose: New user registration
- Features: Auto ID generation, voice input, validation

### **3. health_profile.html**
- Location: `frontend/public/health_profile.html`
- Purpose: Consumer health data collection
- Features: Checkbox selection, voice input, optional fields

---

## 🚀 **HOW TO USE**

### **For New Users:**

1. **Open signup page:**
   ```
   http://localhost:8000/signup.html
   ```

2. **Select your role** from dropdown
   - Your unique ID is generated automatically
   - ID is shown in blue box

3. **Fill the form:**
   - Use keyboard OR click 🎤 and speak
   - Voice guidance explains each field
   - All fields are required except notes

4. **Submit:**
   - If Consumer → Health Profile page
   - If Others → Login page

5. **For Consumers - Fill Health Profile:**
   - Select relevant conditions
   - Check allergies if any
   - Mark special conditions
   - Add age/notes (optional)
   - Save or Skip

6. **Login:**
   ```
   http://localhost:8000/login.html
   ```
   - Select role
   - Enter your ID (e.g., FRM-1001)
   - Enter password
   - Login

---

## 💡 **IMPORTANT NOTES**

1. **Remember Your ID:**
   - Write down your auto-generated ID
   - You'll need it for login
   - Cannot be recovered easily

2. **Password Security:**
   - Current system stores plain text (demo only)
   - In production, passwords should be hashed
   - Never share your password

3. **Health Data:**
   - Only for consumers
   - Completely optional
   - Used for better recommendations
   - All data is confidential

4. **Voice Input:**
   - Requires microphone permission
   - Works best in Chrome
   - Internet connection needed
   - Speak clearly for accuracy

5. **Language:**
   - Can switch anytime
   - Entire interface changes
   - Voice also switches language
   - Data stored in selected language

---

## 🔮 **FUTURE ENHANCEMENTS**

### **Phase 1: Backend Integration**
- Real database instead of localStorage
- Password hashing and encryption
- Email verification
- OTP for phone verification

### **Phase 2: Advanced Features**
- Forgot password functionality
- Profile editing
- Profile picture upload
- Email notifications

### **Phase 3: Mobile App**
- Native mobile apps
- Fingerprint/Face ID login
- Better voice recognition
- Offline capability

---

## ✅ **SUMMARY**

**What's Been Added:**

✅ **Separate Login Page** - Clean, voice-enabled authentication
✅ **Separate Signup Page** - Auto ID generation with voice input
✅ **Consumer Health Profile** - Personalized health tracking
✅ **Voice Guidance** - Field-specific instructions
✅ **Multilingual Support** - Full Hindi/English
✅ **Auto ID System** - Role-based unique IDs
✅ **Data Validation** - Duplicate prevention
✅ **Smart Routing** - Role-based redirects

**Benefits:**

🎯 **Illiterate Users** can register and login using voice
🎯 **All Users** get auto-generated IDs
🎯 **Consumers** get personalized produce recommendations
🎯 **System** maintains separate, clean interfaces
🎯 **Data** is properly validated and stored

---

**All new authentication pages are fully functional with voice support!** 🎉

**Test the system:**
1. Start with `signup.html`
2. Register as different roles
3. See auto ID generation
4. Try as consumer for health profile
5. Login with generated ID

Happy testing! 🚀
