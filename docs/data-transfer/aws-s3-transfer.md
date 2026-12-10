# Transferring data to and from AWS S3

The AWS Command Line Interface (AWS CLI) can upload and download files and folders between the cluster and Amazon S3 buckets while preserving the original directory structure. Two commands cover most use cases:

- `aws s3 cp` copies individual files, or whole folders when used with `--recursive`.
- `aws s3 sync` copies only new or changed files, and is recommended for repeated transfers.

!!! tip "Preserving folder names"
    To keep a folder's name in S3, include the folder name explicitly in the destination path. See [Common mistake to avoid](#common-mistake-to-avoid).

## Loading the AWS CLI

The AWS CLI is provided as a module:

<div class="nord" markdown="1">
```python
module load awscli
aws --version
```

To list the available versions, run `module spider awscli`.

!!! circle-info "Where to run transfers"
    Run transfers from a login node, as compute nodes do not have outbound internet access. For large or long-running transfers, start the transfer inside a `tmux` or `screen` session so that it continues if your SSH connection is interrupted.

## Configuring credentials

The AWS CLI authenticates with an **access key ID** and a **secret access key**. These are issued through AWS Identity and Access Management (IAM), either by you or by the administrator of the AWS account that owns the bucket.

### Creating the credentials file

Run `aws configure` and enter your keys when prompted:

```python
aws configure
```

```python
AWS Access Key ID [None]: AKIAIOSFODNN7EXAMPLE
AWS Secret Access Key [None]: wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
Default region name [None]: eu-west-2
Default output format [None]: json
```

This creates two files in your home directory.

`~/.aws/credentials` holds the keys:

```ini
[default]
aws_access_key_id = AKIAIOSFODNN7EXAMPLE
aws_secret_access_key = wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
```

`~/.aws/config` holds the other settings:

```ini
[default]
region = eu-west-2
output = json
```

Restrict access to these files so that only you can read them:

```python
chmod 700 ~/.aws
chmod 600 ~/.aws/credentials ~/.aws/config
```

If you have been issued temporary credentials, these include a session token as well. Add it to the same profile in `~/.aws/credentials` as `aws_session_token = <token>`.

!!! warning "Keep your keys private"
    Anyone holding your keys can read, modify or delete data in the bucket and incur charges on the AWS account. Do not store keys in shared project or group directories, Git repositories, scripts or Slurm job scripts. If a key is exposed, deactivate it in IAM immediately and request a replacement.

### Adding more than one key pair

If you work with several AWS accounts or buckets that use different keys, store each key pair as a separate **named profile**. Run `aws configure` with the `--profile` option and choose a name for the profile:

```python
aws configure --profile projectB
```

The new key pair is added to `~/.aws/credentials` as a new section, alongside the existing default profile:

```ini
[default]
aws_access_key_id = AKIAIOSFODNN7EXAMPLE
aws_secret_access_key = wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY

[projectB]
aws_access_key_id = AKIAI44QH8DHBEXAMPLE
aws_secret_access_key = je7MtGbClwBF/2Zp9Utk/h3yCo8nvbEXAMPLEKEY
```

The settings for the profile are added to `~/.aws/config`:

```ini
[default]
region = eu-west-2
output = json

[profile projectB]
region = eu-west-2
output = json
```

Repeat the command with a different profile name for each further key pair. You can also add profiles by editing the files in a text editor.

!!! circle-info "Section headers differ between the two files"
    In `~/.aws/credentials` a named profile is written as `[projectB]`. In `~/.aws/config` it must be written as `[profile projectB]`. The default profile is written as `[default]` in both files. Keep this in mind when editing the files by hand.

To use a named profile, pass `--profile` to each command:

```py
aws s3 ls s3://project-b-bucket/ --profile projectB
```

Alternatively, set the profile for the rest of your shell session:

```py
export AWS_PROFILE=projectB
aws s3 ls s3://project-b-bucket/
```

Commands without `--profile` or `AWS_PROFILE` use the `[default]` profile.

To check which profiles are configured and which account a profile connects to:

```py
aws configure list-profiles
aws sts get-caller-identity --profile projectB
```

!!! circle-info "Environment variables"
    If `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` are set in your environment, they can take precedence over the credentials file. If the CLI connects with the wrong account, check for these variables and remove them with `unset AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY`.

## Uploading and downloading files

### Upload a file

```py
aws s3 cp myfile.txt s3://my-bucket/myfile.txt
```

### Download a file

```py
aws s3 cp s3://my-bucket/myfile.txt ./myfile.txt
```

## Uploading and downloading folders with `cp`

### Upload a folder

```py
aws s3 cp ./MYFOLDER/ s3://my-bucket/MYFOLDER/ --recursive
```

This preserves the folder name, its subfolders and its files.

=== "Local source"

    ```py
    MYFOLDER/
    ├── file1.txt
    └── subfolder/
        └── file2.txt
    ```

=== "S3 destination"

    ```py
    my-bucket/
    └── MYFOLDER/
        ├── file1.txt
        └── subfolder/
            └── file2.txt
    ```

### Download a folder

```py
aws s3 cp s3://my-bucket/MYFOLDER/ ./MYFOLDER/ --recursive
```

This recreates the `MYFOLDER` directory locally, including its subfolders and files.

## Synchronising folders with `sync`

`aws s3 sync` compares the source and destination and copies only files that are new or whose size or modification time has changed. This makes it the recommended command for repeated transfers and for resuming an interrupted transfer.

### Upload a folder

```py
aws s3 sync ./MYFOLDER/ s3://my-bucket/MYFOLDER/
```

### Download a folder

```py
aws s3 sync s3://my-bucket/MYFOLDER/ ./MYFOLDER/
```

### Excluding or including files

Use `--exclude` and `--include` to filter which files are transferred. Filters are applied in the order given, and later filters take precedence.

```py
# Skip temporary files and the Snakemake working directory
aws s3 sync ./MYFOLDER/ s3://my-bucket/MYFOLDER/ --exclude "*.tmp" --exclude ".snakemake/*"

# Transfer only compressed FASTQ files
aws s3 sync ./MYFOLDER/ s3://my-bucket/MYFOLDER/ --exclude "*" --include "*.fastq.gz"
```

The same options work with `aws s3 cp --recursive`.

### Create an exact mirror

To make the destination contain exactly the same files as the source, add `--delete`.

!!! danger "`--delete` removes files"
    `--delete` removes any file from the destination that does not exist in the source. When downloading, this deletes files from your directory on the cluster, and they may not be recoverable. Always preview the operation with `--dryrun` first.

Upload:

```py
aws s3 sync ./MYFOLDER/ s3://my-bucket/MYFOLDER/ --delete
```

Download:

```py
aws s3 sync s3://my-bucket/MYFOLDER/ ./MYFOLDER/ --delete
```



`--dryrun` lists the operations that would be performed without transferring or deleting anything:

```py
aws s3 sync ./MYFOLDER/ s3://my-bucket/MYFOLDER/ --delete --dryrun
```

## Checking the contents of a bucket

To list the contents of a folder in S3, with sizes and a total:

```py
aws s3 ls s3://my-bucket/MYFOLDER/ --recursive --human-readable --summarize
```

## Differences between `cp` and `sync`

| Feature                              | `aws s3 cp`             | `aws s3 sync`           |
| ------------------------------------ | ----------------------- | ----------------------- |
| Copy individual files                | Yes                     | No (folders only)       |
| Copy folders                         | Yes, with `--recursive` | Yes                     |
| Skip unchanged files                 | No                      | Yes                     |
| Preserve nested folder structure     | Yes                     | Yes                     |
| Delete extra files at destination    | No                      | Yes, with `--delete`    |
| Filter with `--exclude`/`--include`  | Yes                     | Yes                     |
| Preview with `--dryrun`              | Yes                     | Yes                     |
| Suited to repeated transfers         | No                      | Yes                     |

## Common mistake to avoid

The following command copies the **contents** of `MYFOLDER` directly into the root of the bucket, without the `MYFOLDER` folder name:

```py
# Incorrect: the folder name is not preserved
aws s3 cp ./MYFOLDER/ s3://my-bucket/ --recursive
```

To preserve the folder name, include it in the destination path:

```py
# Correct
aws s3 cp ./MYFOLDER/ s3://my-bucket/MYFOLDER/ --recursive
```

!!! circle-info "Trailing slashes"
    Unlike `rsync`, the AWS CLI does not treat a trailing slash on the source path differently. `./MYFOLDER` and `./MYFOLDER/` behave the same way: the contents of the folder are always copied into the destination path you give.

!!! circle-info "Empty folders"
    S3 does not have real directories. It stores each file as an object whose key includes the full path, such as `MYFOLDER/subfolder/file2.txt`. As a result, empty local folders are not transferred by `cp` or `sync`. All folders that contain files are preserved.
