import { App, ButtonComponent, Modal, Setting } from 'obsidian';

export class ResetModal extends Modal {
	sectionName: string;
	onConfirm: () => void;

	constructor(app: App, sectionName: string, onConfirm: () => void) {
		super(app);
		this.sectionName = sectionName;
		this.onConfirm = onConfirm;
	}

	onOpen() {
		const { contentEl } = this;
		let cancelButton: ButtonComponent | undefined;

		new Setting(contentEl)
			.setName(`Reset all settings of ${this.sectionName}?`)
			.setDesc(
				'Every setting in this section goes back to its default. This cannot be undone. Use the export button first if you want to keep a copy.'
			);

		new Setting(contentEl)
			.addButton((b) => {
				cancelButton = b;
				b.setButtonText('Cancel').onClick(() => this.close());
			})
			.addButton((b) => {
				b.setButtonText('Reset')
					.setWarning()
					.onClick(() => {
						this.close();
						this.onConfirm();
					});
			});

		// Enter should not reset anything by accident
		cancelButton?.buttonEl.focus();
	}

	onClose() {
		this.contentEl.empty();
	}
}
