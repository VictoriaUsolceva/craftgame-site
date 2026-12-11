document.addEventListener('DOMContentLoaded', () => {
  // 1. Валидация чекбокса ПДн в форме подписки
  const subscribeForm = document.getElementById('subscribe-form');
  const pdnCheckbox = document.getElementById('pdn-checkbox');
  const subscribeBtn = document.getElementById('subscribe-btn');

  if (pdnCheckbox && subscribeBtn) {
    subscribeBtn.disabled = !pdnCheckbox.checked;

    pdnCheckbox.addEventListener('change', () => {
      subscribeBtn.disabled = !pdnCheckbox.checked;
    });
  }

  // Вспомогательная функция показа уведомления под формой
  function showFormNotice(formElement, messageText) {
    const existingNotice = formElement.querySelector('.form-notice');
    if (existingNotice) {
      existingNotice.remove();
    }

    const notice = document.createElement('div');
    notice.className = 'form-notice';
    notice.setAttribute('role', 'status');
    notice.textContent = messageText;
    formElement.appendChild(notice);
  }

  // 2. Обработка отправки формы заявки на подбор/заказ игры
  const orderForm = document.getElementById('order-form');
  if (orderForm) {
    orderForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const nameInput = orderForm.querySelector('[name="name"]');
      const userName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'друг';

      showFormNotice(
        orderForm,
        `Спасибо, ${userName}! Ваша заявка принята. Игровед свяжется с вами в ближайшее время.`
      );
      orderForm.reset();
    });
  }

  // 3. Обработка отправки формы подписки на рассылку
  if (subscribeForm) {
    subscribeForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (pdnCheckbox && !pdnCheckbox.checked) {
        return;
      }

      const emailInput = subscribeForm.querySelector('[name="email"]');
      const userEmail = emailInput && emailInput.value.trim() ? emailInput.value.trim() : 'указанную почту';

      showFormNotice(
        subscribeForm,
        `Подписка оформлена! Промокод на скидку 10% отправлен на ${userEmail}.`
      );
      subscribeForm.reset();
      if (subscribeBtn) {
        subscribeBtn.disabled = true;
      }
    });
  }

  // 4. Подстановка названия игры в комментарий при клике «Заказать» в каталоге
  const gameButtons = document.querySelectorAll('[data-game]');
  const commentField = document.getElementById('order-comment');

  if (gameButtons.length > 0 && commentField) {
    gameButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const gameTitle = button.getAttribute('data-game');
        if (gameTitle) {
          commentField.value = `Хочу заказать игру «${gameTitle}».`;
        }
      });
    });
  }
});
