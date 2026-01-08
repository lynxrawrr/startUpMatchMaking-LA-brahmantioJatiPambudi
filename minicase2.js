function splitJobCharacters(str) {
  const hasil = [];
  let temp = "";

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === "-" || ch === ",") {
      hasil.push(temp);
      temp = ""; 
    } else {
      temp += ch;
    }
  }
  hasil.push(temp); 
  return hasil;
}

function reverseJobCharacters(arr) {
  const hasil = [];

  for (let i = 0; i < arr.length; i++) {
    if (i % 2 === 1) {
      const s = arr[i];
      let reversed = "";

      for (let j = s.length - 1; j >= 0; j--) {
        // mulai dari char paling belakang
        reversed += s[j];
      }
      hasil.push(reversed);
    } else {
      hasil.push(arr[i]);
    }
  }
  return hasil;
}

function decryptJobCharacters(arr) {
  const abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  const hasil = [];

  for (let i = 0; i < arr.length; i++) {
    if (i % 2 === 1) {

      const s = arr[i];
      let decrypted = "";

      for (let j = 0; j < s.length; j++) {
        const ch = s[j];
        let index = -1;

        for (let k = 0; k < abc.length; k++) {
          if (abc[k] === ch) {
            index = k;
            break;
          }
        }

        if (index === 0) {
          decrypted += "z";
        } else {
          decrypted += abc[index - 1]; 
        }
      }

      hasil.push(decrypted);
    } else {
      hasil.push(arr[i]); 
    }
  }

  return hasil;
}

function makingDreamTeam(arr) {
  const team = []; // buat nampung tim rek
  for (let i = 0; i < arr.length; i += 2) {
    const pair = [];
    pair.push(arr[i]);
    pair.push(arr[i + 1]);
    team.push(pair);
  }
  return team;
}

function startUpMatchMaking(str) {
  const splitTeam = splitJobCharacters(str);
  const reversedTeam = reverseJobCharacters(splitTeam);
  const decryptedTeam = decryptJobCharacters(reversedTeam);
  const dreamTeam = makingDreamTeam(decryptedTeam);

  if (dreamTeam.length < 3) {
    return "Minimum 3 members in the team";
  } else {
    let hust = false;
    let hist = false;
    let hack = false;

    for (let i = 0; i < dreamTeam.length; i++) {
      const role = dreamTeam[i][1];
      if (role === "hustler") {
        hust = true;
      } else if (role === "hipster") {
        hist = true;
      } else if (role === "hacker") {
        hack = true;
      }
    }
    if (hust && hist && hack) {
      return "Match your Dream Start-Up Team";
    } else {
      return "The job composition is not suitable";
    }
  }
}

// Test Case
console.log(startUpMatchMaking("idaz-sfmutvi,anggara-sfutqji,fika-sfldbi"));


console.log(
  startUpMatchMaking(
    "eko-sfldbi,fajrin-sfmutvi,abdullah-sfutqji,anggara-sfutqji"
  )
);
// Match your Dream Start-Up Team

console.log(
  startUpMatchMaking(
    "abdullah-sfldbi,fajrin-sfmutvi,samir-sfldbi,eko-sfmutvi,basil-sfmutvi"
  )
);
// The job composition in the team is not suitable

console.log(startUpMatchMaking("samir-sfmutvi,basil-sfutqji,eko-sfmutvi"));
// The job composition in the team is not suitable

console.log(startUpMatchMaking("samir-sfmutvi,basil-sfutqji"));
// Minimum 3 members in the team
