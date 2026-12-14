class BookApp {
  constructor(bookEl) {
    this.book = bookEl;
    this.sheets = Array.from(bookEl.querySelectorAll('.sheet'));
    this.faces = Array.from(bookEl.querySelectorAll('.face'));
    this.totalSheets = this.sheets.length;
    this.totalFaces = this.faces.length;

    this.currentSheet = 0;
    this.currentFace = 0;
    this.isMobile = window.innerWidth <= 768;
    this.isAnimating = false;
    this.flipDuration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 560;

    this.statusEl = document.getElementById('progressStatus');
    this.syncVisibilityAndInert();
    this.render(false);
    this.bindEvents();
    // Enganche aditivo para módulos interactivos (no altera la navegación).
    window.bookApp = this;
  }

  // Estado legible para módulos complementarios. No modifica currentSheet/currentFace.
  getState() {
    let visibleFaces;
    if (this.isMobile) {
      visibleFaces = [this.currentFace];
    } else if (this.currentSheet === 0) {
      visibleFaces = [0];
    } else if (this.currentSheet === this.totalSheets) {
      visibleFaces = [this.totalFaces - 1];
    } else {
      visibleFaces = [this.currentSheet * 2 - 1, this.currentSheet * 2];
    }
    return {
      sheet: this.currentSheet,
      totalSheets: this.totalSheets,
      face: this.isMobile ? this.currentFace : visibleFaces[0],
      visibleFaces: visibleFaces,
      totalFaces: this.totalFaces,
      isMobile: this.isMobile,
      isAnimating: this.isAnimating
    };
  }

  isDialogOpen() {
    return !!document.querySelector('dialog[open]');
  }

  syncVisibilityAndInert() {
    this.faces.forEach((face, idx) => {
      let visible = false;
      if (this.isMobile) {
        visible = idx === this.currentFace;
      } else {
        if (this.currentSheet === 0) {
          visible = idx === 0;
        } else if (this.currentSheet === this.totalSheets) {
          visible = idx === this.totalFaces - 1;
        } else {
          const leftFace = this.currentSheet * 2 - 1;
          const rightFace = this.currentSheet * 2;
          visible = idx === leftFace || idx === rightFace;
        }
      }
      face.inert = !visible;
      face.setAttribute('aria-hidden', String(!visible));
    });
  }

  updateStatus() {
    if (!this.statusEl) return;
    if (this.isMobile) {
      this.statusEl.textContent = `Página ${this.currentFace + 1} de ${this.totalFaces}`;
    } else if (this.currentSheet === 0) {
      this.statusEl.textContent = 'Portada';
    } else if (this.currentSheet === this.totalSheets) {
      this.statusEl.textContent = 'Contraportada';
    } else {
      this.statusEl.textContent = `Pliego ${this.currentSheet} de ${this.totalSheets - 1}`;
    }
  }

  render(animate = true, turningRange = null) {
    this.updateStatus();
    this.syncVisibilityAndInert();

    if (this.isMobile) {
      const turning = animate && this.flipDuration > 0 && turningRange;
      this.faces.forEach((face, idx) => {
        face.classList.remove('mobile-turned', 'mobile-current', 'mobile-next', 'mobile-turning');
        if (idx < this.currentFace) face.classList.add('mobile-turned');
        else if (idx === this.currentFace) face.classList.add('mobile-current');
        else if (idx === this.currentFace + 1) face.classList.add('mobile-next');
        if (turning && idx >= turning.min && idx <= turning.max) {
          face.classList.add('mobile-turning');
          const card = face;
          setTimeout(() => card.classList.remove('mobile-turning'), this.flipDuration + 100);
        }
      });
      return;
    }

    this.book.classList.remove('state-closed-front', 'state-open', 'state-closed-back');
    if (this.currentSheet === 0) this.book.classList.add('state-closed-front');
    else if (this.currentSheet === this.totalSheets) this.book.classList.add('state-closed-back');
    else this.book.classList.add('state-open');

    this.sheets.forEach((sheet, idx) => {
      const flipped = idx < this.currentSheet;
      sheet.classList.toggle('flipped', flipped);

      const inMotion = turningRange && idx >= turningRange.min && idx <= turningRange.max;
      if (inMotion && animate && this.flipDuration > 0) {
        sheet.style.zIndex = this.totalSheets + 10 + (flipped ? idx : this.totalSheets - idx);
        setTimeout(() => {
          sheet.style.zIndex = flipped ? idx + 1 : this.totalSheets - idx;
        }, this.flipDuration);
      } else {
        sheet.style.zIndex = flipped ? idx + 1 : this.totalSheets - idx;
      }
    });
    // Aviso aditivo: estado de lectura tras cada render (init, next/prev,
    // goToFace, resize). Los módulos interactivos escuchan sin reimplementar
    // la lógica de navegación.
    try {
      window.dispatchEvent(new CustomEvent('book:navigate', { detail: this.getState() }));
    } catch (e) { /* sin soporte: el libro no depende de este aviso */ }
  }

  lock(ms = this.flipDuration) {
    if (ms <= 0) return;
    this.isAnimating = true;
    setTimeout(() => {
      this.isAnimating = false;
    }, ms);
  }

  next() {
    if (window.__introActive) return;
    if (this.isAnimating) return;
    if (this.isMobile && this.currentFace < this.totalFaces - 1) {
      this.lock();
      const turning = this.currentFace;
      this.currentFace++;
      this.render(true, { min: turning, max: turning });
    } else if (!this.isMobile && this.currentSheet < this.totalSheets) {
      this.lock();
      const turning = this.currentSheet;
      this.currentSheet++;
      this.render(true, { min: turning, max: turning });
    }
  }

  prev() {
    if (window.__introActive) return;
    if (this.isAnimating) return;
    if (this.isMobile && this.currentFace > 0) {
      this.lock();
      this.currentFace--;
      this.render(true);
    } else if (!this.isMobile && this.currentSheet > 0) {
      this.lock();
      this.currentSheet--;
      this.render(true, { min: this.currentSheet, max: this.currentSheet });
    }
  }

  goToFace(targetFace) {
    if (window.__introActive) return;
    if (this.isAnimating) return;
    const clamped = Math.max(0, Math.min(this.totalFaces - 1, targetFace));

    if (this.isMobile) {
      if (clamped === this.currentFace) return;
      this.lock();
      this.currentFace = clamped;
      this.render(true);
      return;
    }

    const targetSheet = Math.ceil(clamped / 2);
    if (targetSheet === this.currentSheet) return;

    const min = Math.min(this.currentSheet, targetSheet);
    const max = Math.max(this.currentSheet, targetSheet) - 1;
    this.lock();
    this.currentSheet = targetSheet;
    this.render(true, { min, max });
  }

  bindEvents() {
    document.getElementById('btnNext').addEventListener('click', () => this.next());
    document.getElementById('btnPrev').addEventListener('click', () => this.prev());
    document.getElementById('btnIndex').addEventListener('click', () => this.goToFace(2));
    document.getElementById('ribbonIndex').addEventListener('click', () => this.goToFace(2));

    this.book.addEventListener('click', (e) => {
      const jump = e.target.closest('[data-goto-face]');
      if (jump) {
        e.preventDefault();
        this.goToFace(parseInt(jump.dataset.gotoFace, 10));
        return;
      }
      const corner = e.target.closest('[data-action]');
      if (corner) {
        e.preventDefault();
        if (corner.dataset.action === 'next') this.next();
        if (corner.dataset.action === 'prev') this.prev();
      }
    });

    this.book.addEventListener('animationend', (e) => {
      if (e.animationName === 'mobilePageTurnOut') {
        e.target.classList.remove('mobile-turning');
      }
    });

    window.addEventListener('keydown', (e) => {
      if (this.isDialogOpen() || document.querySelector('.ix-context-panel.is-open')) return;
      if (e.target.closest('input, textarea, select')) return;
      if (e.key === 'ArrowRight') this.next();
      if (e.key === 'ArrowLeft') this.prev();
    });

    let startX = 0;
    let startY = 0;
    this.book.addEventListener('touchstart', (e) => {
      const t = e.changedTouches[0];
      startX = t.clientX;
      startY = t.clientY;
    }, { passive: true });

    this.book.addEventListener('touchend', (e) => {
      const t = e.changedTouches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) this.next();
        else this.prev();
      }
    }, { passive: true });

    window.addEventListener('resize', () => {
      const wasMobile = this.isMobile;
      this.isMobile = window.innerWidth <= 768;
      if (wasMobile !== this.isMobile) {
        if (this.isMobile) {
          this.currentFace = Math.min(this.totalFaces - 1, this.currentSheet * 2);
        } else {
          this.currentSheet = Math.ceil(this.currentFace / 2);
        }
        this.render(false);
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new BookApp(document.getElementById('book'));
});
