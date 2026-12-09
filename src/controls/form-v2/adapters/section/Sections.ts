import { ServiceRegistry } from "@core";
import type { ISection } from "./Section";

/** The form's sections, by name. */
export interface ISections {
    /** The sections drawn, by name. */
    readonly parts: ServiceRegistry<{ [name: string]: ISection }>;
    /** @throws While no section of that name is drawn. */
    get(name: string): ISection;
    find(name: string): ISection | undefined;
    /** In the order they are drawn. */
    getAll(): ISection[];
}

export class Sections implements ISections {
    public readonly parts = new ServiceRegistry<{ [name: string]: ISection }>();

    public get(name: string): ISection {
        return this.parts.get(name);
    }

    public find(name: string): ISection | undefined {
        return this.parts.find(name);
    }

    public getAll(): ISection[] {
        return this.parts.getAll();
    }

    public destroy(): void {
        this.parts.destroy();
    }
}
