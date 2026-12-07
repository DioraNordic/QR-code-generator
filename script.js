
const container = document.getElementById("qrcode")
const input = document.getElementById("website")
const BtnCode = document.getElementById("qr-btn")
const BtnDownload = document.getElementById("btn-download")
const BtnCopy = document.getElementById("share-btn")
const FirstDisplay = document.getElementById("url-input")
const PopUp = document.getElementById("main-content")
PopUp.style.display = 'none';


BtnCode.addEventListener('click', (event) =>{
    event.preventDefault()
    let url = input.value
    container.innerHTML = ''
if(!url.startsWith('https://')){
   url = 'https://' + url
}

try{
    new URL(url)

   }catch(err){
    console.log('некорректный URL')
   }

        new QRCode(container, {
        text: url,
        width: 150,
        height: 150,
});
    FirstDisplay.style.display = 'none';
    PopUp.style.display = 'flex';
})

BtnDownload.addEventListener('click', ()=>{
    const qrCanvas = container.querySelector('canvas')
    const a = document.createElement('a')
   
    a.download = 'qrcode.png'
    a.href = qrCanvas.toDataURL('image/png')
    a.click()
})

BtnCopy.addEventListener('click', ()=>{
    const canvas = container.querySelector('canvas')
    canvas.toBlob(async (blob) => {
        if(!blob) return
     try{
        await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
        
    ])
        alert("QR code link copied to clipboard!");
     } catch(err){
        console.error(
            "Не удалось скопировать"
        )
     }
  // Для надёжности при необходимости конвертируйте в image/png через <canvas>
  
})
})