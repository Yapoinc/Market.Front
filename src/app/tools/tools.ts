export class Tools {
    static sleep(millsec: number, showSpinner: boolean = false): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, millsec));
    }

}