import { describe, expect, it } from "vitest";
import { renderInquiryEmail } from "./inquiry-email";

describe("inquiry email", () => {
  it("escapes submitted HTML and preserves message line breaks", () => {
    const html = renderInquiryEmail({
      name: '<img src=x onerror="alert(1)">',
      email: "visitor@example.com",
      phone: "+39 123 & 456",
      subject: 'A <sculpture> & "installation"',
      description: "First line\r\n<script>alert('test')</script>\nLast line",
    });
    expect(html).not.toContain("<img");
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;img src=x onerror=&quot;alert(1)&quot;&gt;");
    expect(html).toContain("+39 123 &amp; 456");
    expect(html).toContain(
      "A &lt;sculpture&gt; &amp; &quot;installation&quot;",
    );
    expect(html).toContain(
      "First line<br>&lt;script&gt;alert(&#39;test&#39;)&lt;/script&gt;<br>Last line",
    );
  });

  it("encodes reply links without introducing extra email headers", () => {
    const html = renderInquiryEmail({
      name: "Visitor",
      email: "visitor+art@example.com",
      phone: "+39 123456789",
      subject: "Wall art & Bcc: another@example.com",
      description: "Please send details.",
    });
    expect(html).toContain(
      'href="mailto:visitor%2Bart%40example.com?subject=Re%3A%20Wall%20art%20%26%20Bcc%3A%20another%40example.com"',
    );
    expect(html).toContain('href="mailto:visitor%2Bart%40example.com"');
  });
});
