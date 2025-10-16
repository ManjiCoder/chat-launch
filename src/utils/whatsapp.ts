class Whatsapp {
  public phoneNumber: string;
  public message?: string;

  constructor(phoneNumber: string, message?: string) {
    this.phoneNumber = phoneNumber.replace('+', '');
    if (message) {
      this.message = encodeURIComponent(message);
    }
  }
  /**
   * Generates the WhatsApp URL for the given phone number and optional message
   */
  public getURL() {
    if (this.message) {
      return `https://wa.me/${this.phoneNumber}?text=${this.message}`;
    } else {
      return `https://wa.me/${this.phoneNumber}`;
    }
  }
}

export default Whatsapp;
