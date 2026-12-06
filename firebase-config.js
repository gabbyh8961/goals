// Paste your Firebase web app settings between the quotes below.
window.FB_CONFIG = {
  apiKey: "rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    match /shared/{docId} {
      allow create: if request.auth != null && request.auth.token.email in request.resource.data.emails;
      allow read, update, delete: if request.auth != null && request.auth.token.email in resource.data.emails;
    }
  }
}
",
  authDomain: "rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    match /shared/{docId} {
      allow create: if request.auth != null && request.auth.token.email in request.resource.data.emails;
      allow read, update, delete: if request.auth != null && request.auth.token.email in resource.data.emails;
    }
  }
}
",
  projectId: "rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    match /shared/{docId} {
      allow create: if request.auth != null && request.auth.token.email in request.resource.data.emails;
      allow read, update, delete: if request.auth != null && request.auth.token.email in resource.data.emails;
    }
  }
}
",
  storageBucket: "rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    match /shared/{docId} {
      allow create: if request.auth != null && request.auth.token.email in request.resource.data.emails;
      allow read, update, delete: if request.auth != null && request.auth.token.email in resource.data.emails;
    }
  }
}
",
  messagingSenderId: "rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    match /shared/{docId} {
      allow create: if request.auth != null && request.auth.token.email in request.resource.data.emails;
      allow read, update, delete: if request.auth != null && request.auth.token.email in resource.data.emails;
    }
  }
}
",
  appId: "rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    match /shared/{docId} {
      allow create: if request.auth != null && request.auth.token.email in request.resource.data.emails;
      allow read, update, delete: if request.auth != null && request.auth.token.email in resource.data.emails;
    }
  }
}
"
};
