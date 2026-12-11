
using System;
using System.Diagnostics;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Text.RegularExpressions;
using System.Windows.Forms;

[assembly: AssemblyTitle("Atualização Lantana 0.4.0")]
[assembly: AssemblyVersion("0.4.0.0")]
[assembly: AssemblyFileVersion("0.4.0.0")]

static class Update
{
    [STAThread]
    static int Main(string[] args)
    {
        try
        {
#if INSTALLER_TEST
            Install(args[0]);
#else
            string root = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Programs", "Lantana");
            if (MessageBox.Show("Instalar a atualização offline 0.4.0 sobre a Lantana 0.2.0, 0.2.1 ou 0.2.2 deste usuário?", "Lantana", MessageBoxButtons.OKCancel) != DialogResult.OK)
                return 0;
            if (Process.GetProcessesByName("Lantana").Length != 0)
                throw new InvalidOperationException("Feche a Lantana antes de executar a atualização.");
            Install(root);
            MessageBox.Show("Lantana 0.4.0 instalada. Abra o aplicativo pelo atalho de sempre.", "Lantana");
#endif
            return 0;
        }
        catch (Exception error)
        {
#if INSTALLER_TEST
            Console.Error.WriteLine(error);
#else
            MessageBox.Show(error.Message, "Lantana", MessageBoxButtons.OK, MessageBoxIcon.Error);
#endif
            return 1;
        }
    }

    static string Version(string directory)
    {
        string package = Path.Combine(directory, "package.json");
        return File.Exists(package)
            ? Regex.Match(File.ReadAllText(package), @"""version""\s*:\s*""([^""]+)""").Groups[1].Value
            : "";
    }

    static void Install(string root)
    {
        string resources = Path.Combine(root, "resources");
        string app = Path.Combine(resources, "app");
        if (!File.Exists(Path.Combine(root, "Lantana.exe")))
            throw new InvalidOperationException("Instale a Lantana offline neste usuário antes de aplicar esta atualização.");
        string current = Version(app);
        if (current == "0.4.0") return;
        if (current != "0.2.0" && current != "0.2.1" && current != "0.2.2")
            throw new InvalidOperationException("Esta atualização se aplica à Lantana offline 0.2.0, 0.2.1 ou 0.2.2.");
        string staging = Path.Combine(resources, "app-stage-" + Guid.NewGuid().ToString("N"));
        string backup = Path.Combine(resources, "app-backup-" + current + "-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(staging);
        try
        {
            using (var payload = Assembly.GetExecutingAssembly().GetManifestResourceStream("Lantana.App"))
            using (var archive = new ZipArchive(payload, ZipArchiveMode.Read))
            {
                foreach (var entry in archive.Entries)
                {
                    if (String.IsNullOrEmpty(entry.Name) || entry.FullName != entry.Name)
                        throw new InvalidDataException("Arquivo inesperado no pacote.");
                    entry.ExtractToFile(Path.Combine(staging, entry.Name));
                }
            }
            if (Version(staging) != "0.4.0")
                throw new InvalidDataException("O pacote da atualização está incompleto.");
            Directory.Move(app, backup);
            try { Directory.Move(staging, app); }
            catch
            {
                Directory.Move(backup, app);
                throw;
            }
        }
        finally
        {
            if (Directory.Exists(staging)) Directory.Delete(staging, true);
        }
    }
}

