
(() => {
  let draft = structuredClone(window.homepageContent);

  const frame = document.querySelector('iframe');
  const status = document.querySelector('#status');

  function preview() {
    frame.contentWindow.postMessage({
      type: 'homepage-preview',
      content: draft
    }, '*');
  }

  frame.addEventListener('load', preview);

  function field(label, value, change, multiline = false) {
    const wrapper = document.createElement('label');
    wrapper.textContent = label;

    const input = document.createElement(
      multiline ? 'textarea' : 'input'
    );

    input.value = value || '';

    input.addEventListener('input', () => {
      change(input.value);
      preview();
    });

    wrapper.append(input);
    return wrapper;
  }

  // Contact links and recent updates

  function listItems() {
    const links = document.querySelector('#links');
    links.replaceChildren();

    draft.links.forEach((link, i) => {
      const row = document.createElement('div');
      row.className = 'entry';

      row.append(
        field('Link Label', link.label, v => link.label = v),
        field('Link URL (use mailto: for email)', link.url, v => link.url = v)
      );

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Remove Link';

      remove.onclick = () => {
        draft.links.splice(i, 1);
        listItems();
        preview();
      };

      row.append(remove);
      links.append(row);
    });

    const updates = document.querySelector('#updates');
    updates.replaceChildren();

    draft.updates.forEach((item, i) => {
      const row = document.createElement('div');
      row.className = 'entry';

      row.append(
        field('Display Date', item.label, v => item.label = v),
        field('Date (YYYY-MM-DD or YYYY-MM)', item.date, v => item.date = v),
        field('Tag', item.tag, v => item.tag = v),
        field('Update Content', item.text, v => item.text = v, true)
      );

      const controls = document.createElement('div');
      controls.className = 'actions';

      for (const [label, offset] of [
        ['Move Up', -1],
        ['Move Down', 1],
        ['Remove', 0]
      ]) {
        const b = document.createElement('button');

        b.type = 'button';
        b.textContent = label;

        b.disabled =
          offset !== 0 &&
          (i + offset < 0 || i + offset >= draft.updates.length);

        b.onclick = () => {
          if (offset) {
            [draft.updates[i], draft.updates[i + offset]] =
              [draft.updates[i + offset], draft.updates[i]];
          } else {
            draft.updates.splice(i, 1);
          }

          listItems();
          preview();
        };

        controls.append(b);
      }

      row.append(controls);
      updates.append(row);
    });
  }

  // Populate editor fields

  function populate() {
    document.querySelectorAll('[data-field]').forEach(input => {
      input.value = draft[input.dataset.field] || '';
    });

    document.querySelector('#about').value =
      draft.about.join('\n\n');

    listItems();
    preview();
  }

  // Update profile information

  document.querySelectorAll('[data-field]').forEach(input => {
    input.addEventListener('input', () => {
      draft[input.dataset.field] = input.value;
      preview();
    });
  });

  // Update About Me

  document.querySelector('#about').addEventListener('input', event => {
    draft.about = event.target.value
      .split(/\n\s*\n/)
      .filter(Boolean);

    preview();
  });

  // Upload profile photo

  document.querySelector('#photo-file').addEventListener('change', async event => {
    const file = event.target.files[0];

    if (!file) return;

    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      status.textContent = 'Please select a PNG, JPG, or WebP image.';
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      status.textContent = 'Please select a profile photo smaller than 10 MB.';
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      draft.photo = reader.result;

      document.querySelector('[data-field="photo"]').value =
        draft.photo;

      preview();

      status.textContent =
        'The profile photo has been updated in the preview. Export the file to save your changes.';
    };

    reader.readAsDataURL(file);
  });

  // Add a contact link

  document.querySelector('#add-link').onclick = () => {
    draft.links.push({
      label: 'New Link',
      icon: 'email',
      url: ''
    });

    listItems();
    preview();
  };

  // Add a recent update

  document.querySelector('#add-update').onclick = () => {
    draft.updates.unshift({
      date: '',
      label: '',
      tag: 'UPDATE',
      text: ''
    });

    listItems();
    preview();
  };

  // Export homepage content

  document.querySelector('#export').onclick = () => {
    const blob = new Blob(
      [
        '// Generated by the homepage editor.\nwindow.homepageContent = ' +
        JSON.stringify(draft, null, 2) +
        ';\n'
      ],
      {
        type: 'text/javascript;charset=utf-8'
      }
    );

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');

    a.href = url;
    a.download = 'homepage-content.js';
    a.click();

    setTimeout(() => URL.revokeObjectURL(url), 3000);

    status.textContent =
      'Export complete. Replace the existing file in your project root directory and run quarto render. Downloading the file alone will not update your website.';
  };

  // Restore current website content

  document.querySelector('#reset').onclick = () => {
    if (confirm('Discard unexported changes and restore the current website content?')) {
      draft = structuredClone(window.homepageContent);

      populate();

      status.textContent =
        'The current website content has been restored.';
    }
  };

  // Prevent form submission

  document.querySelector('form').addEventListener('submit', e => {
    e.preventDefault();
  });

  // Initialize the editor

  populate();
})();
