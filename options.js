(async () => {
  const localStorage = window.localStorage;

  if (!localStorage) {
    console.warn('Could not Find the local storage.');
    //return;;;
  }

  const welcomedToLuperly = localStorage.getItem('welcomedToLuperly');
  let volcanoCooldown;

  if (!welcomedToLuperly || welcomedToLuperly != 'true') {
    alert('welcome to luperly, you can join the discord by going to the discord button on this page.');
    localStorage.setItem('welcomedToLuperly', 'true');
  }

  // I am randomly writing code don't bully me : (
})();
