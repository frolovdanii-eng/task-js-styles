export function hasClass(elem, elemClass) {
    if (elem.classList) {
        return elem.classList.contains(elemClass);
    } else {
        return new RegExp('\\b' + elemClass + '\\b').test(elem.className);
    }
}

export function addClass(elem, elemClass) {
    if (elem.classList) {
        elem.classList.add(elemClass);
    } else if (!hasClass(elem, elemClass)) {
        elem.className += ' ' + elemClass;
    }
}

export function removeClass(elem, elemClass) {
    if (elem.classList) {
        elem.classList.remove(elemClass);
    } else {
        elem.className = elem.className
            .replace(new RegExp('\\b' + elemClass + '\\b', 'g'), '')
            .trim();
    }
}

export function toggleClass(elem, elemClass) {
    if (elem.classList) {
        elem.classList.toggle(elemClass);
    } else {
        if (hasClass(elem, elemClass)) {
            removeClass(elem, elemClass);
        } else {
            addClass(elem, elemClass);
        }
    }
}
