/* Sends visitors to the "coming soon" page until they enter the password.
   To relaunch, delete the gate.js line from each page. */
try {
  if (sessionStorage.getItem('gl-access') !== 'yes') location.replace('coming-soon.html');
} catch (e) {}
