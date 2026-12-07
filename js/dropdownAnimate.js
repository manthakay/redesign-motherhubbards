// /* From Codepen Nurmuhammad - https://codepen.io/editor/deoro07/pen/01a23032-a17a-75f5-9c17-943d8e80c694 */
// Adapted with Claude
function setOpen(root, isOpen) {
  root.querySelector('.dropdownlist').classList.toggle('show', isOpen);
  root.querySelector('.dropbtn').setAttribute('aria-expanded', String(isOpen));
}

function closeAll(except) {
  document.querySelectorAll('.dropdown').forEach(function (d) {
    if (d !== except) setOpen(d, false);
  });
}

function initDropdown(root) {
  const trigger = root.querySelector('.dropbtn');
  const list = root.querySelector('.dropdownlist');
  console.log('Initializing dropdown for root:', root, 'Trigger:', trigger, 'List:', list);
  if (!trigger || !list) return;

  const links = () => [...list.querySelectorAll('a')];
  console.log('Dropdown links:', links());
  const isOpen = () => list.classList.contains('show');

  let typed = '';
  let typedTimer;

  function open(focus) {
    closeAll(root);
    setOpen(root, true);
    const items = links();
    if (focus === 'first') items[0]?.focus();
    if (focus === 'last') items[items.length - 1]?.focus();
  }

  function close(returnFocus) {
    setOpen(root, false);
    if (returnFocus) trigger.focus();
  }

  function jumpTo(letter) {
    clearTimeout(typedTimer);
    typed += letter.toLowerCase();
    typedTimer = setTimeout(() => (typed = ''), 600);

    const items = links();
    const start = items.indexOf(document.activeElement) + (typed.length === 1 ? 1 : 0);
    const ordered = [...items.slice(start), ...items.slice(0, start)];
    ordered.find((a) => a.textContent.trim().toLowerCase().startsWith(typed))?.focus();
  }

  // Mouse (and Enter, which fires click on an anchor)
  trigger.addEventListener('click', function (e) {
    e.preventDefault(); // href="#" would otherwise jump to top
    if (isOpen()) close(false);
    else open();
  });

  // Keyboard on the trigger
  trigger.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') open('first');
    else if (e.key === 'ArrowUp') open('last');
    else if (e.key === ' ') { isOpen() ? close(false) : open(); }
    else return;
    e.preventDefault();
  });

  // Keyboard inside the list
  list.addEventListener('keydown', function (e) {
    const items = links();
    const index = items.indexOf(document.activeElement);
    let handled = true;

    switch (e.key) {
      case 'ArrowDown': items[(index + 1) % items.length].focus(); break;
      case 'ArrowUp':   items[(index - 1 + items.length) % items.length].focus(); break;
      case 'Home':      items[0].focus(); break;
      case 'End':       items[items.length - 1].focus(); break;
      default:
        handled = e.key.length === 1 && !e.metaKey && !e.ctrlKey && e.key !== ' ';
        if (handled) jumpTo(e.key);
    }

    if (handled) e.preventDefault();
  });

  // Escape works from the trigger or from inside the list
  root.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) {
      e.preventDefault();
      close(true);
    }
  });

  // Close when keyboard focus moves out of this dropdown
  root.addEventListener('focusout', function (e) {
    if (e.relatedTarget && !root.contains(e.relatedTarget)) close(false);
  });
}

document.querySelectorAll('.dropdown').forEach(initDropdown);

// Close everything when clicking outside any dropdown
document.addEventListener('click', function (e) {
  if (!e.target.closest('.dropdown')) closeAll();
});