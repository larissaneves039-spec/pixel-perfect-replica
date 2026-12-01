import { beforeEach, describe, expect, it } from "vitest";
import { clearSavedForm, DEFAULT_FORM, freshForm, loadGeminiKey, loadKey, saveGeminiKey, saveKey } from "@/lib/formState";

describe("isolamento das execuções", () => {
  beforeEach(() => localStorage.clear());

  it("descarta configurações e palavras-chave de execuções anteriores", () => {
    localStorage.setItem("bgvideo.form.v1", JSON.stringify({ theme: "Tema antigo", keywords: ["antiga"], format: "9:16", minutes: 25 }));
    clearSavedForm();
    const form = freshForm();
    expect(form.theme).toBe("");
    expect(form.keywords).toEqual([]);
    expect(form.format).toBe("16:9");
    expect(form.minutes).toBe(1);
    expect(localStorage.getItem("bgvideo.form.v1")).toBeNull();
  });

  it("não compartilha palavras-chave, seções nem legendas entre vídeos", () => {
    const previous = freshForm();
    previous.keywords.push("anterior");
    previous.sections.push({ description: "Anterior", weight: 1 });
    previous.captions.push({ start: 0, end: 5, text: "Anterior" });
    expect(freshForm()).toEqual(DEFAULT_FORM);
    expect(freshForm().keywords).toEqual([]);
    expect(freshForm().sections).toEqual([]);
    expect(freshForm().captions).toEqual([]);
  });

  it("preserva apenas as chaves de API ao limpar dados anteriores", () => {
    saveKey("pexels-test");
    saveGeminiKey("gemini-test");
    clearSavedForm();
    expect(loadKey()).toBe("pexels-test");
    expect(loadGeminiKey()).toBe("gemini-test");
  });
});