function openTab(tabId, el){
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  el.classList.add('active');
}

function copyText(id){
  const txt = document.getElementById(id);
  txt.select();
  txt.setSelectionRange(0,99999);
  document.execCommand("copy");
  alert("Copied!");
}

document.getElementById('encryptBtn').addEventListener('click', () => {
  const text = document.getElementById('plainText').value;
  const algo = document.getElementById('algorithm').value;
  const key = document.getElementById('encryptKey').value;

  if(!text || !key){ alert("Enter text and key!"); return; }

  let encrypted = "";

  if(algo === "AES"){
    encrypted = CryptoJS.AES.encrypt(text,key).toString();
  } else if(algo === "DES"){
    encrypted = CryptoJS.DES.encrypt(text,key).toString();
  } else if(algo === "RSA"){
    encrypted = btoa(text); // simple demo
  }

  document.getElementById('encryptedText').value = encrypted;
});

document.getElementById('decryptBtn').addEventListener('click', () => {
  const text = document.getElementById('cipherText').value;
  const algo = document.getElementById('decAlgorithm').value;
  const key = document.getElementById('decryptKey').value;

  if(!text || !key){ alert("Enter text and key!"); return; }

  let decrypted = "";

  try {
    if(algo === "AES"){
      decrypted = CryptoJS.AES.decrypt(text,key).toString(CryptoJS.enc.Utf8);
    } else if(algo === "DES"){
      decrypted = CryptoJS.DES.decrypt(text,key).toString(CryptoJS.enc.Utf8);
    } else if(algo === "RSA"){
      decrypted = atob(text);
    }

    document.getElementById('decryptedText').value = decrypted;
  } catch(e){
    alert("Decryption failed!");
  }
});