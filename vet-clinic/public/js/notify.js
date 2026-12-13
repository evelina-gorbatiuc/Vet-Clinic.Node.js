const socket = io();

socket.on('newPet', data => {
  const box = document.createElement('div');
  box.className = 'toast';
  box.textContent = `Новый питомец: ${data.name}. Добавил: ${data.admin}, ${data.date}`;
  box.onclick = () => box.remove();
  document.getElementById('notifications').appendChild(box);
  setTimeout(() => box.remove(), 10000);
});