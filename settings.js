require('dotenv').config();

const settings = {
  packname: 'Knight Bot',
  author: '‎',
  botName: "Knight Bot",
  botOwner: 'Professor', // MEX
  ownerNumber: '254705282205', //Set your number here without + symbol, just add country code & number without any space
  giphyApiKey: 'KnightBot!H4sIAAAAAAAAA5VUXZOqOBD9L3kd6yqIoFZN1QICoqIiAuLWfYgQIPJpCCje8r9v4czszMPu3dm30HT6nD590r9AXuAKLVELpr9ASXADKeqOtC0RmAKpDkNEQA8EkEIwBZf52a/MnVGfroeF4SnbwTFvdkbFq2FSEet2TPtDM9yIl8x8BY8eKOtTiv3fFLQ1nywG4opwvqA76kZukLjlYBpdD3Vp3H00UC3sZtENi6/g0VWEmOA8UsoYZYjAdInaLcTke/SxdNh593biBhfsFwNDV0fliUeVXLO3m4saVdPWY8kiTe59j36fjzMu4zKFGQZbsV8m5dE/b52h3awwy9eaGOmnrXQqt4r3Rr/CUY4CPUA5xbT9tu54WUmXOW71g5Cka946b3O+WMXe7QSTRLwJzvq0LFdng7Di94hvDvouXvM3Loc7Zm5LmPfc6+yUKrLpXkg2kjcax4j3qmDNr8S35MMryf/RfanjWRowizxr5/uho3no5CCi2+qSg6rHz63z8GqsX+7K/Ju2aWcLSxKN0lRaOSiC6CXSuRfmeBpOjuttEZ+HM0EfaHNPHIqf9CGtye9YclKd8fuaU5nRrPH3dONdlRtV9bsPpURdxsbe4spyW+2W/tEd1i+Lk6fDtey0LYsitJGsaKtjbi1mq/AF7e/3U1aMZfH12VGCWj0AU+bRAwRFuKIEUlzkXUxgewAGjYV8guhTXSDyzMsyjUpvcT/u7gt6cmalajJGnrq44RrZbdK9F6Z3v/VfQQ+UpPBRVaFgjitakNZAVQUjVIHpnz97IEc3+ja3Dm3I9ECISUXtvC7TAgYfQ/34CX2/qHNqtbkvdwdEwHTwGUaU4jyqOhnrHBI/xg2SY0grMA1hWqG/G0QEBe+xHiBF3V3T87D4zQBk2dAlM7I6wd7xuuwAUYjTqksw+syE2JqyOrAjGmmaaEeiHIngk9/HnN+E1PNLLnqHcRDq7T6WV7W8OxdxonulZbCccxhf4gV0z7xlmq//UARMweLmOE7MF7wsLjleHgv2IR8n7qrcKBtYaMv6BuPtUHYnw0Jh+GplCFwtjDzbkY+QuzEOv8RUcuzaNF1xYGbcfbe+i+ZrhxagBvvoK5hqW1gZrtk7Dbm4tm1tl7JViCZHZXZ1ckUgEk0ITKQNw0ySHUaJFghu6OgiHuVZLDf5eNGn/s4XLzOZ3cmShq+xHL05MHtaHwdgCtgRJwxG7JhlB6Mpx/9R/bh2E4Rl+SNHFPRA+kybcOyEH7ECM2AZ9pnYxT8eU/q+xPDTZ13l7jPE6LkTctjh/TfSmwad9waP3pca71vmX4wiWQu+vGpqf35ojYQzsRAlHq8fZW1pn9e16vSXheWmxUuSKODx+NkDZQppWJAMTAHMA1LgoGsTVlT8tPseZ6iiMCvBlBEm/Jgbc9zo8RdpjM4SIwcAAA==',
  commandMode: "public",
  maxStoreMessages: 20, 
  storeWriteInterval: 10000,
  description: "This is a bot for managing group commands and automating tasks.",
  version: "3.0.8",
  updateZipUrl: "https://github.com/mruniquehacker/Knightbot-MD/archive/refs/heads/main.zip",
  // Media / Knight API (song, video, cards, etc.)
  knightApiUrl: process.env.KNIGHT_API_URL || 'https://knightbotapi.stream',
  knightApiKey: process.env.KNIGHT_API_KEY || 'knight',
  mediaApiUrl: process.env.MEDIA_API_URL || 'https://knightbotapi.stream',
  mediaApiKey: process.env.MEDIA_API_KEY || 'knight',
  princeApiUrl: process.env.PRINCE_API_URL || 'https://api.princetechn.com',
  princeApiKey: process.env.PRINCE_API_KEY || 'prince',
};

module.exports = settings;
