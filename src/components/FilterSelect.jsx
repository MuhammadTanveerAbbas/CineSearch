import { useEffect, useId, useRef, useState } from "react";

const ChevronIcon = () => (
  <svg className="fselect__chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12 5 5 9-10" />
  </svg>
);

const MENU_MAX_HEIGHT = 300;

const FilterSelect = ({ icon, label, value, options = [], onChange }) => {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [opensUp, setOpensUp] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const listId = useId();

  const selectedIndex = Math.max(0, options.findIndex((option) => option.value === value));
  const selected = options[selectedIndex] || options[0];

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (!open || !menuRef.current) return;
    menuRef.current.focus({ preventScroll: true });
    const option = menuRef.current.children[activeIndex];
    option?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);

  const openMenu = () => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) {
      const spaceBelow = window.innerHeight - rect.bottom;
      setOpensUp(spaceBelow < Math.min(MENU_MAX_HEIGHT, window.innerHeight * 0.45) && rect.top > spaceBelow);
    }
    setActiveIndex(selectedIndex);
    setOpen(true);
  };

  const closeMenu = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const choose = (index) => {
    onChange?.(options[index].value);
    closeMenu();
  };

  const onTriggerKeyDown = (event) => {
    if (open) return;
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
      event.preventDefault();
      openMenu();
    }
  };

  const onMenuKeyDown = (event) => {
    switch (event.key) {
      case "Escape":
        event.preventDefault();
        closeMenu();
        break;
      case "Tab":
        setOpen(false);
        break;
      case "ArrowDown":
        event.preventDefault();
        setActiveIndex((index) => Math.min(options.length - 1, index + 1));
        break;
      case "ArrowUp":
        event.preventDefault();
        setActiveIndex((index) => Math.max(0, index - 1));
        break;
      case "Home":
        event.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        event.preventDefault();
        setActiveIndex(options.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        choose(activeIndex);
        break;
      default:
        break;
    }
  };

  return (
    <div className="fselect" ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        className={`fselect__trigger ${open ? "is-open" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={`${label}: ${selected?.label ?? ""}`}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onTriggerKeyDown}
      >
        <span className="fselect__icon" aria-hidden="true">{icon}</span>
        <span className="fselect__value">{selected?.label}</span>
        <ChevronIcon />
      </button>

      {open ? (
        <ul
          className={`fselect__menu ${opensUp ? "fselect__menu--up" : ""}`}
          id={listId}
          ref={menuRef}
          role="listbox"
          aria-label={label}
          tabIndex={-1}
          aria-activedescendant={`${listId}-${activeIndex}`}
          onKeyDown={onMenuKeyDown}
        >
          {options.map((option, index) => (
            <li
              key={option.value || `${listId}-any`}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={option.value === value}
              className={`fselect__option ${index === activeIndex ? "is-active" : ""} ${option.value === value ? "is-selected" : ""}`}
              onPointerEnter={() => setActiveIndex(index)}
              onClick={() => choose(index)}
            >
              <span>{option.label}</span>
              {option.value === value ? <CheckIcon /> : null}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
};

export default FilterSelect;
