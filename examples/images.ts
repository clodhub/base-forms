import { createForm } from "../implementation/web/index.ts";

export const scenes = [{
  name: "validation",
  caption: "Example form with labelled controls, validation errors and first-invalid focus.",
  width: 720,
  height: 600,
  render(root: HTMLElement) {
    root.innerHTML = `<style>
      .form-example{box-sizing:border-box;padding:32px;background:#f4f6f5;color:#172d22;font:16px system-ui;height:100%}
      .form-example h1{font-size:24px}.form-example form>div{margin:18px 0}
      .form-example label{display:block;font-weight:600}.form-example input,.form-example textarea{display:block;box-sizing:border-box;width:100%;margin:8px 0;padding:10px;font:inherit;border:1px solid #52695c;border-radius:4px}
      .form-example button{font:inherit;margin:8px 12px 0 0;padding:10px 18px;border:1px solid #172d22;border-radius:4px;background:#e4f3e7}
      .form-example [aria-invalid=true]{border-color:#a51b26}.form-example [role=alert]{color:#a51b26}
      .form-example :focus-visible{outline:3px solid #2958b8;outline-offset:3px}
      </style><section class="form-example"><h1>Example enquiry</h1><p>Sample content. No data leaves this page.</p><div class="mount"></div></section>`;
    const form = createForm(root.querySelector(".mount")!, {
      label: "Example enquiry", submitLabel: "Send example", resetLabel: "Reset example",
      fields: [
        { name: "email", label: "Email", type: "email", required: true,
          messages: { required: "Enter an example email" } },
        { name: "message", label: "Message", type: "textarea", required: true,
          messages: { required: "Enter an example message" } },
      ],
      onSubmit() {},
    });
    form.validate();
  },
}];
