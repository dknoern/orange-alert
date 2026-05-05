```
 npm install -g eas-cli   
 eas login     
 eas init  
 eas build:configure  
 eas build --platform ios --profile production
 eas submit --platform ios --latest      
 ```


 in app.json:

 ```
 {
  "expo": {
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.seattleweb.orangealert",
      ...
 ```