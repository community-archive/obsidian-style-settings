import { ResetModal } from './ResetModal';
import { App } from 'obsidian';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { buttons, focused } = vi.hoisted(() => ({
	buttons: {} as Record<string, () => void>,
	focused: [] as string[],
}));

vi.mock('obsidian', () => {
	class Button {
		text = '';
		buttonEl = { focus: () => focused.push(this.text) };
		setButtonText(text: string) {
			this.text = text;
			return this;
		}
		setWarning() {
			return this;
		}
		onClick(fn: () => void) {
			buttons[this.text] = fn;
			return this;
		}
	}

	return {
		Modal: class {
			contentEl = { empty: (): void => undefined };
			open() {
				this.onOpen();
			}
			close() {
				this.onClose();
			}
			onOpen(): void {}
			onClose(): void {}
		},
		Setting: class {
			setName() {
				return this;
			}
			setDesc() {
				return this;
			}
			addButton(cb: (b: Button) => void) {
				cb(new Button());
				return this;
			}
		},
	};
});

describe('ResetModal', () => {
	const onConfirm = vi.fn();

	beforeEach(() => {
		onConfirm.mockClear();
		focused.length = 0;
		new ResetModal({} as App, 'Minimal', onConfirm).open();
	});

	it('does not reset when it opens, and focuses Cancel', () => {
		expect(onConfirm).not.toHaveBeenCalled();
		expect(focused).toEqual(['Cancel']);
	});

	it('does not reset on Cancel', () => {
		buttons['Cancel']();
		expect(onConfirm).not.toHaveBeenCalled();
	});

	it('resets once on Reset', () => {
		buttons['Reset']();
		expect(onConfirm).toHaveBeenCalledTimes(1);
	});
});
